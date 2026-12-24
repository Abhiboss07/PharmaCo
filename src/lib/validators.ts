import { z } from "zod";

export const ALLOWED_PRESCRIPTION_TYPES = [
  "image/jpeg",
  "image/png",
  "application/pdf",
] as const;

export const MAX_PRESCRIPTION_BYTES = 5 * 1024 * 1024; // 5 MB

export const prescriptionSchema = z.object({
  fileName: z.string().min(1, "Please select a prescription file."),
  fileType: z.enum(ALLOWED_PRESCRIPTION_TYPES, {
    message: "Only JPG, PNG, or PDF files are accepted.",
  }),
  fileSize: z
    .number()
    .positive("The selected file appears to be empty.")
    .max(MAX_PRESCRIPTION_BYTES, "File size must be 5 MB or smaller."),
  notes: z.string().max(240, "Notes must be under 240 characters.").optional(),
});

export function validatePrescriptionFile(file: File, notes?: string) {
  return prescriptionSchema.safeParse({
    fileName: file.name,
    fileType: file.type,
    fileSize: file.size,
    notes: notes?.trim() || undefined,
  });
}
