import z from "zod";

export const forgotPasswordSchema = z.object({
  email: z.email("Adresă de email invalidă!"),
});
