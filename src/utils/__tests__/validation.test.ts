import { describe, it, expect } from "vitest";
import {
  validateContactForm,
  type ContactFormData,
} from "../validation";

describe("validateContactForm", () => {
  const validData: ContactFormData = {
    name: "John Doe",
    email: "john@example.com",
    subject: "Hello",
    message: "This is a test message",
  };

  it("should return isValid true for valid data", () => {
    const result = validateContactForm(validData);
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("should return error when name is empty", () => {
    const result = validateContactForm({ ...validData, name: "" });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContainEqual({
      field: "name",
      message: "Nama wajib diisi",
    });
  });

  it("should return error when name is only whitespace", () => {
    const result = validateContactForm({ ...validData, name: "   " });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContainEqual({
      field: "name",
      message: "Nama wajib diisi",
    });
  });

  it("should return error when email is empty", () => {
    const result = validateContactForm({ ...validData, email: "" });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContainEqual({
      field: "email",
      message: "Email wajib diisi",
    });
  });

  it("should return error when email format is invalid", () => {
    const result = validateContactForm({ ...validData, email: "not-an-email" });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContainEqual({
      field: "email",
      message: "Format email tidak valid",
    });
  });

  it("should return error when subject is empty", () => {
    const result = validateContactForm({ ...validData, subject: "" });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContainEqual({
      field: "subject",
      message: "Subjek wajib diisi",
    });
  });

  it("should return error when message is empty", () => {
    const result = validateContactForm({ ...validData, message: "" });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContainEqual({
      field: "message",
      message: "Pesan wajib diisi",
    });
  });

  it("should return all errors when all fields are empty", () => {
    const result = validateContactForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(4);
    const fields = result.errors.map((e) => e.field);
    expect(fields).toContain("name");
    expect(fields).toContain("email");
    expect(fields).toContain("subject");
    expect(fields).toContain("message");
  });

  it("should return multiple errors for multiple invalid fields", () => {
    const result = validateContactForm({
      name: "",
      email: "bad-email",
      subject: "Hello",
      message: "",
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(3);
    const fields = result.errors.map((e) => e.field);
    expect(fields).toContain("name");
    expect(fields).toContain("email");
    expect(fields).toContain("message");
  });

  it("should prioritize empty email error over format error", () => {
    const result = validateContactForm({ ...validData, email: "  " });
    expect(result.isValid).toBe(false);
    const emailErrors = result.errors.filter((e) => e.field === "email");
    expect(emailErrors).toHaveLength(1);
    expect(emailErrors[0].message).toBe("Email wajib diisi");
  });
});
