
import { z } from "zod";

export const sendNotificationSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),
  message: z
    .string()
    .min(5, "Message must be at least 5 characters")
    .max(100, "Message cannot exceed 100 characters"),
  target_audience: z.string().min(1, "Please select a target audience"),
});

export type SendNotificationForm = z.infer<typeof sendNotificationSchema>;