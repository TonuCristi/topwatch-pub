import z from "zod";

export const orderDetailsSchema = z.object({
  fullName: z
    .string()
    .min(1, "Acest câmp este obligatoriu!")
    .max(50, "Acest câmp nu poate depăși 50 de caractere!"),
  email: z
    .email("Adresă de email invalidă!")
    .max(100, "Acest câmp nu poate depăși 100 de caractere!"),
  phoneNumber: z
    .string()
    .min(1, "Acest câmp este obligatoriu!")
    .max(50, "Acest câmp nu poate depăși 50 de caractere!")
    .transform((v) => v.replace(/\s+/g, ""))
    .refine((v) => /^(6|7)\d{7}$/.test(v), "Număr de telefon invalid!"),
  city: z
    .string()
    .min(1, "Acest câmp este obligatoriu!")
    .max(50, "Acest câmp nu poate depăși 50 de caractere!"),
  address: z
    .string()
    .min(1, "Acest câmp este obligatoriu!")
    .max(100, "Acest câmp nu poate depăși 100 de caractere!"),
  orderNote: z
    .string()
    .max(500, "Acest câmp nu poate depăși 500 de caractere!"),
  paymentMethod: z.literal(["cash", "card", "applePay"]),
});
