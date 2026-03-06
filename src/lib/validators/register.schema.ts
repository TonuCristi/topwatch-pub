import z from "zod";

import { passwordSchema } from "./password.schema";

export const registerSchema = z.object({
  fullName: z
    .string()
    .min(1, "Acest câmp este obligatoriu!")
    .max(100, "Acest câmp nu poate depăși 100 de caractere!"),
  email: z.email("Adresă de email invalidă!"),
  password: passwordSchema,
});
