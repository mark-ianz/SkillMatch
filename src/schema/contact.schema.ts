import { z } from "zod";

export const contactMessageSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters"),
  phone_number: z
    .string()
    .max(20, "Phone number must be less than 20 characters")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(200, "Subject must be less than 200 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters"),
  honeypot: z
    .string()
    .max(0, "Invalid submission") // Must be empty - spam check
    .optional()
    .or(z.literal("")),
  user_type: z.enum(["applicant", "company", "guest"]).optional(),
  user_id: z.string().optional(),
  company_id: z.string().optional(),
});

// Alias for form usage
export const contactFormSchema = contactMessageSchema;

export const updateContactMessageSchema = z.object({
  status: z.enum(["unread", "read", "replied", "resolved", "archived"]).optional(),
  admin_notes: z.string().max(2000, "Notes must be less than 2000 characters").optional(),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
export type UpdateContactMessageInput = z.infer<typeof updateContactMessageSchema>;
