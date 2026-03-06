import z from "zod";

export const reviewFormSchema = z.object({
  fullName: z
    .string()
    .min(1, "Acest câmp este obligatoriu!")
    .max(50, "Acest câmp nu poate depăși 50 de caractere!"),
  content: z
    .string()
    .min(1, "Acest câmp este obligatoriu!")
    .max(500, "Acest câmp nu poate depăși 500 de caractere!"),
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
