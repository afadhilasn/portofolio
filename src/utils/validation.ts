export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationError {
  field: keyof ContactFormData;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: ValidationError[] = [];

  if (!data.name.trim()) {
    errors.push({ field: "name", message: "Nama wajib diisi" });
  }

  if (!data.email.trim()) {
    errors.push({ field: "email", message: "Email wajib diisi" });
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.push({ field: "email", message: "Format email tidak valid" });
  }

  if (!data.subject.trim()) {
    errors.push({ field: "subject", message: "Subjek wajib diisi" });
  }

  if (!data.message.trim()) {
    errors.push({ field: "message", message: "Pesan wajib diisi" });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
