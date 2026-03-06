import z from "zod";

import { passwordSchema } from "./password.schema";

export const loginSchema = z.object({
  email: z.email("Adresă de email invalidă!"),
  password: passwordSchema,
});
