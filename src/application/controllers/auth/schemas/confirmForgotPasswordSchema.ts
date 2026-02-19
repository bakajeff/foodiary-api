import * as z from "zod";

export const confirmForgotPasswordSchema = z.object({
  email: z.email(),
  confirmationCode: z.string(),
  password: z.string().min(8),
});

export type ConfirmForgotPasswordBody = z.infer<
  typeof confirmForgotPasswordSchema
>;
