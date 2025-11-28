import { z } from "zod";

export const updateNameSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
});

export const updateEmailSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const updatePasswordSchema = z
  .object({
    oldPassword: z
      .string()
      .min(6, "Current password must be at least 6 characters"),
    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const updateProfileImageSchema = z.object({
  profileImage: z
    .any()
    .refine(
      (files) => files && files.length > 0 && files[0] instanceof File,
      "Please upload a valid image"
    ),
});

export const verifyUpdatedEmailSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export type NameForm = z.infer<typeof updateNameSchema>;
export type EmailForm = z.infer<typeof updateEmailSchema>;
export type PasswordForm = z.infer<typeof updatePasswordSchema>;
export type ProfileImageForm = z.infer<typeof updateProfileImageSchema>;
export type VerifyEmailForm = z.infer<typeof verifyUpdatedEmailSchema>;
