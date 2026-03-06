import z from "zod";

export const editUserPersonalInfoSchema = z.object({
  name: z
    .string()
    .min(1, "Acest câmp este obligatoriu!")
    .max(50, "Acest câmp nu poate depăși 50 de caractere!"),
  // email: z
  //   .email("Adresă de email invalidă!")
  //   .max(100, "Acest câmp nu poate depăși 100 de caractere!"),
  // phoneNumber: z
  //   .string()
  //   .max(50, "Acest câmp nu poate depăși 50 de caractere!")
  //   .transform((v) => v.replace(/\s+/g, ""))
  //   .refine(
  //     (v) => (v ? /^(6|7)\d{7}$/.test(v) : true),
  //     "Număr de telefon invalid!",
  //   ),
});
