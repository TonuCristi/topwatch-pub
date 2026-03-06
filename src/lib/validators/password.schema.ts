import { z } from "zod";

export const passwordSchema = z
  .string()
  .trim()
  .min(8, {
    message: "Parola trebuie să conțină cel puțin 8 caractere!",
  })
  .regex(new RegExp(".*[A-Z].*"), {
    message: "Parola trebuie să conțină cel puțin o literă mare!",
  })
  .regex(new RegExp(".*[a-z].*"), {
    message: "Parola trebuie să conțină cel puțin o literă mică!",
  })
  .regex(new RegExp(".*[0-9].*"), {
    message: "Parola trebuie să conțină cel puțin o cifră!",
  });
// .regex(new RegExp(".*[`~<>?,./!@#$%^&*()\\-_+=\"'|{}\\[\\];:\\\\].*"), {
//   message: "Parola trebuie să conțină cel puțin un caracter special!",
// });
