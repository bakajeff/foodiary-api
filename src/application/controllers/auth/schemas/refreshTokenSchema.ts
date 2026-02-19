import * as z from "zod";

export const refreshTokenSchema = z.object({
  refreshToken: z.string(),
});

export type RefreshTokenBody = z.infer<typeof refreshTokenSchema>;
