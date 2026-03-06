import z from "zod";

import { loginSchema } from "../validators/login.schema";
import { registerSchema } from "../validators/register.schema";
import { editUserPersonalInfoSchema } from "../validators/editUserPersonalInfo.schema";
import { changePasswordSchema } from "../validators/changePassword.schema";
import { forgotPasswordSchema } from "../validators/forgotPassword.schema";
import { resetPasswordSchema } from "../validators/resetPassword.schema";

export type Login = z.infer<typeof loginSchema>;

export type Register = z.infer<typeof registerSchema>;

export type UserPersonalInfo = z.infer<typeof editUserPersonalInfoSchema>;

export type ForgotPassword = z.infer<typeof forgotPasswordSchema>;

export type ResetPassword = z.infer<typeof resetPasswordSchema>;

export type ChangePassword = z.infer<typeof changePasswordSchema>;
