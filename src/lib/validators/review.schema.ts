import z from "zod";

export const reviewSchema = z.object({
  fullName: z
    .string()
    .min(1, "Numele complet este obligatoriu!")
    .max(50, "Numele complet nu poate depăși 50 de caractere!"),
  content: z
    .string()
    .min(1, "Conținutul recenziei este obligatoriu!")
    .max(500, "Conținutul recenziei nu poate depăși 500 de caractere!"),
  createdAt: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        return !isNaN(Date.parse(val));
      },
      {
        message: "Data selectată nu este validă!",
      },
    ),
});
