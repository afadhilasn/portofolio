import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ContactFormData } from "../validation";

vi.mock("@emailjs/browser", () => ({
  default: {
    send: vi.fn(),
  },
}));

import emailjs from "@emailjs/browser";
import { sendEmail, type EmailServiceConfig } from "../emailService";

const mockSend = vi.mocked(emailjs.send);

const config: EmailServiceConfig = {
  serviceId: "service_test",
  templateId: "template_test",
  publicKey: "pk_test",
};

const validFormData: ContactFormData = {
  name: "John Doe",
  email: "john@example.com",
  subject: "Hello",
  message: "This is a test message",
};

describe("sendEmail", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return success result when EmailJS send succeeds", async () => {
    mockSend.mockResolvedValueOnce({ status: 200, text: "OK" });

    const result = await sendEmail(config, validFormData);

    expect(result.success).toBe(true);
    expect(result.message).toContain("berhasil");
  });

  it("should call emailjs.send with correct parameters", async () => {
    mockSend.mockResolvedValueOnce({ status: 200, text: "OK" });

    await sendEmail(config, validFormData);

    expect(mockSend).toHaveBeenCalledOnce();
    expect(mockSend).toHaveBeenCalledWith(
      "service_test",
      "template_test",
      {
        from_name: "John Doe",
        from_email: "john@example.com",
        subject: "Hello",
        message: "This is a test message",
      },
      { publicKey: "pk_test" },
    );
  });

  it("should return failure result when EmailJS throws a network error", async () => {
    mockSend.mockRejectedValueOnce(new Error("Network Error"));

    const result = await sendEmail(config, validFormData);

    expect(result.success).toBe(false);
    expect(result.message).toContain("Network Error");
    expect(result.message).toContain("Gagal mengirim pesan");
  });

  it("should return failure result when EmailJS throws a service error", async () => {
    mockSend.mockRejectedValueOnce(new Error("Service unavailable"));

    const result = await sendEmail(config, validFormData);

    expect(result.success).toBe(false);
    expect(result.message).toContain("Service unavailable");
  });

  it("should handle non-Error thrown values gracefully", async () => {
    mockSend.mockRejectedValueOnce("unexpected string error");

    const result = await sendEmail(config, validFormData);

    expect(result.success).toBe(false);
    expect(result.message).toContain("kesalahan tidak dikenal");
  });

  it("should return an EmailSendResult object with success and message fields", async () => {
    mockSend.mockResolvedValueOnce({ status: 200, text: "OK" });

    const result = await sendEmail(config, validFormData);

    expect(result).toHaveProperty("success");
    expect(result).toHaveProperty("message");
    expect(typeof result.success).toBe("boolean");
    expect(typeof result.message).toBe("string");
  });

  it("should return an EmailSendResult object on failure with correct shape", async () => {
    mockSend.mockRejectedValueOnce(new Error("fail"));

    const result = await sendEmail(config, validFormData);

    expect(result).toHaveProperty("success");
    expect(result).toHaveProperty("message");
    expect(typeof result.success).toBe("boolean");
    expect(typeof result.message).toBe("string");
  });
});
