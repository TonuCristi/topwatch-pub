import z from "zod";

export const placeOrderSchema = z.object({
  email: z
    .email("Adresă de email invalidă!")
    .max(100, "Adresă de email nu poate depăși 100 de caractere!"),
  fullName: z
    .string()
    .min(1, "Numele complet este obligatoriu!")
    .max(50, "Numele complet nu poate depăși 50 de caractere!"),
  phoneNumber: z
    .string()
    .min(1, "Numărul de telefon este obligatoriu!")
    .max(50, "Numărul de telefon nu poate depăși 50 de caractere!")
    .transform((v) => v.replace(/\s+/g, ""))
    .refine((v) => /^(6|7)\d{7}$/.test(v), "Număr de telefon invalid!"),
  city: z
    .string()
    .min(1, "Numele orașului este obligatoriu!")
    .max(50, "Numele orașului nu poate depăși 50 de caractere!"),
  address: z
    .string()
    .min(1, "Adresa este obligatorie!")
    .max(100, "Adresa nu poate depăși 100 de caractere!"),
  orderNote: z
    .string()
    .max(500, "Notița comenzii nu poate depăși 500 de caractere!"),
  paymentMethod: z.literal(["cash", "card", "applePay"]),
});
