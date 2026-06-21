import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().optional(),
  status: z.enum(["PENDING", "COMPLETED"], {
    message: "Status is required",
  }),
});

export type TaskFormValues = z.infer<typeof taskSchema>;
