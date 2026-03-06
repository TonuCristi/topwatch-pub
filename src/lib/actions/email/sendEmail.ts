"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(
  to: string,
  subject: string,
  text: string,
): Promise<{
  error: string | null;
}> {
  try {
    const response = await resend.emails.send({
      from: "no-reply@topwatch.md",
      to: [to],
      subject: subject,
      html: `<strong>${text}</strong>`,
      text,
    });

    console.log(response);

    return {
      error: null,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
