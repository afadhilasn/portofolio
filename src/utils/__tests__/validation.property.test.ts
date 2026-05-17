import { describe, it, expect } from "vitest";
import fc from "fast-check";
import {
  validateContactForm,
  type ContactFormData,
} from "../validation";

/**
 * Property-based tests for contact form validation.
 *
 * **Validates: Requirements 7.2, 7.3**
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Arbitrary: non-empty string after trimming (printable chars, at least one non-whitespace)
const nonEmptyTrimmedString = fc
  .string({ minLength: 1, maxLength: 50 })
  .filter((s) => s.trim().length > 0);

// Arbitrary: valid email that matches the regex used in validation.ts
const validEmail = fc.emailAddress().filter((email) => EMAIL_REGEX.test(email.trim()));

// Arbitrary: valid contact form data (all fields non-empty after trim, email valid)
const validContactFormData: fc.Arbitrary<ContactFormData> = fc
  .tuple(nonEmptyTrimmedString, validEmail, nonEmptyTrimmedString, nonEmptyTrimmedString)
  .map(([name, email, subject, message]) => ({ name, email, subject, message }));

// Fields that can be made empty/whitespace-only
const formFields: (keyof ContactFormData)[] = ["name", "email", "subject", "message"];

// Arbitrary: whitespace-only or empty string
const emptyOrWhitespace = fc.oneof(
  fc.constant(""),
  fc.constant("   "),
  fc.constant("\t"),
  fc.constant("  \t  ")
);

// Arbitrary: invalid email (non-empty but doesn't match email regex)
const invalidEmail = fc.oneof(
  // No @ sign
  nonEmptyTrimmedString.filter((s) => !s.includes("@")),
  // Missing domain part
  nonEmptyTrimmedString.map((s) => `${s.replace(/@/g, "")}@`),
  // Missing local part
  nonEmptyTrimmedString.map((s) => `@${s.replace(/@/g, "")}`),
  // Plain word
  fc.constant("not-an-email"),
  fc.constant("user@"),
  fc.constant("@domain.com"),
  fc.constant("user@domain"),
  fc.constant("user name@domain.com")
).filter((s) => s.trim().length > 0 && !EMAIL_REGEX.test(s.trim()));

describe("Contact form validation - Property-based tests", () => {
  describe("Feature: portfolio-website, Property 5: Contact form validation detects invalid input", () => {
    it("should return isValid: false when at least one field is empty", () => {
      /**
       * **Validates: Requirements 7.3**
       *
       * For any contact form data where at least one field is empty (or whitespace-only),
       * validation should return isValid: false with errors for each invalid field.
       */
      fc.assert(
        fc.property(
          validContactFormData,
          fc.subarray(formFields, { minLength: 1 }),
          emptyOrWhitespace,
          (baseData, fieldsToEmpty, emptyValue) => {
            const data = { ...baseData };
            for (const field of fieldsToEmpty) {
              data[field] = emptyValue;
            }

            const result = validateContactForm(data);

            expect(result.isValid).toBe(false);
            expect(result.errors.length).toBeGreaterThan(0);

            // Each emptied field should have a corresponding error
            for (const field of fieldsToEmpty) {
              const fieldError = result.errors.find((e) => e.field === field);
              expect(fieldError).toBeDefined();
              expect(fieldError!.message).toBeTruthy();
            }
          }
        ),
        { numRuns: 100 }
      );
    });

    it("should return isValid: false when email has invalid format", () => {
      /**
       * **Validates: Requirements 7.3**
       *
       * For any contact form data where the email doesn't match valid format,
       * validation should return isValid: false with an error for the email field.
       */
      fc.assert(
        fc.property(
          nonEmptyTrimmedString,
          invalidEmail,
          nonEmptyTrimmedString,
          nonEmptyTrimmedString,
          (name, email, subject, message) => {
            const data: ContactFormData = { name, email, subject, message };
            const result = validateContactForm(data);

            expect(result.isValid).toBe(false);

            const emailError = result.errors.find((e) => e.field === "email");
            expect(emailError).toBeDefined();
            expect(emailError!.message).toBeTruthy();
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe("Feature: portfolio-website, Property 6: Contact form validation accepts valid input", () => {
    it("should return isValid: true and empty errors for valid form data", () => {
      /**
       * **Validates: Requirements 7.2**
       *
       * For any contact form data where all fields are non-empty (after trimming)
       * and email matches valid format, validation should return isValid: true
       * with an empty errors array.
       */
      fc.assert(
        fc.property(validContactFormData, (data) => {
          const result = validateContactForm(data);

          expect(result.isValid).toBe(true);
          expect(result.errors).toHaveLength(0);
        }),
        { numRuns: 100 }
      );
    });
  });
});
