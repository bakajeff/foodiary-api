import * as z from "zod";

export const helloSchema = z.object({
  account: z.object({
    name: z.string().min(1, "name is required"),
  }),
  email: z.email(),
});

export type HelloBody = z.infer<typeof helloSchema>;
