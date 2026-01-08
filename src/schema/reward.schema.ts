import { z } from "zod";

export const rewardSchema = z.object({
  user_search: z
    .string()
    .min(1, { message: "Enter at least 1 characters" })
    .max(40),

  free_generations: z
    .number()
    .min(0, { message: "Required" })
});

export type RewardFormData = z.infer<typeof rewardSchema>;