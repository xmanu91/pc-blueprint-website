import { EmailTemplate } from '../../components/EmailTemplate';
import { pcBlueprintFormSchema } from '../../form/schema';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    console.log("Sending email...");
    const body = await request.json();
    const validation = pcBlueprintFormSchema.safeParse(body);

    if (!validation.success) {
      return Response.json(
        { error: "Invalid form payload", details: validation.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: ['xmanu.linguet@gmail.com'],
      subject: 'Notification de Requête',
      react: EmailTemplate(validation.data),
    });

    if (error) {
        console.error("Error sending email:", error);
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    console.error("Unexpected error:", error);
    return Response.json({ error: "An unexpected error occurred" }, { status: 500 });
  }
}
