import { Profile } from "@application/entities/Profile";
import * as z from "zod";

export const signUpSchema = z.object({
  account: z.object({
    email: z.email(),
    password: z.string().min(8),
  }),
  profile: z.object({
    name: z.string().min(1),
    birthDate: z.iso.date().transform((date) => new Date(date)),
    gender: z.enum(Profile.Gender),
    goal: z.enum(Profile.Goal),
    height: z.number(),
    weight: z.number(),
    activityLevel: z.enum(Profile.ActivityLevel),
  }),
});

export type SignUpBody = z.infer<typeof signUpSchema>;
