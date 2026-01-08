import { z } from "zod";

// Allowed durations with labels
const ALLOWED_DURATIONS = {
  7: "weekly",
  30: "monthly",
  90: "quarterly",
  365: "yearly",
} as const;

type DurationValue = keyof typeof ALLOWED_DURATIONS;

const basePackageSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  price: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Invalid price format (e.g., 199 or 199.99)"),
  description: z.string().min(15, "Description must be at least 15 characters"),
  features: z
    .array(
      z.object({
        title: z.string().min(3, "Each feature must be at least 3 characters"),
      })
    )
    .min(1, "At least one feature is required"),
  experience_limit: z
    .number({ message : "Experience limit must be a number" })
    .min(0, "Experience limit cannot be negative"),
  duration_in_days: z
    .number({ message : "Duration must be a number" })
    .refine(
      (val): val is DurationValue => Object.keys(ALLOWED_DURATIONS).includes(String(val)),
      {
        message:
          "Invalid duration. Please choose from 7 (weekly), 30 (monthly), 90 (quarterly), or 365 (yearly).",
      }
    ),
});

// Create & Update Schemas
export const createPackageSchema = basePackageSchema;
export const updatePackageSchema = basePackageSchema.extend({
  id: z.number().optional(),
});

// Types
export type PackageFormData = z.infer<typeof updatePackageSchema>;
export type CreatePackageData = z.infer<typeof createPackageSchema>;