import emailjs from "@emailjs/browser";
import type { ContactFormData } from "./validation";

export interface EmailServiceConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export interface EmailSendResult {
  success: boolean;
  message: string;
}

export async function sendEmail(
  config: EmailServiceConfig,
  data: ContactFormData,
): Promise<EmailSendResult> {
  try {
    await emailjs.send(
      config.serviceId,
      config.templateId,
      {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject,
        message: data.message,
      },
      { publicKey: config.publicKey },
    );

    return {
      success: true,
      message: "Pesan berhasil dikirim! Terima kasih telah menghubungi saya.",
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Terjadi kesalahan tidak dikenal";

    return {
      success: false,
      message: `Gagal mengirim pesan: ${errorMessage}. Silakan coba lagi atau hubungi langsung via email.`,
    };
  }
}
