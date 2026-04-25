import { EmailTemplate } from "../../components/EmailTemplate";
import { pcBlueprintFormSchema } from "../../form/schema";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const MAX_BODY_SIZE = 10_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

const jsonResponse = (
  body: Record<string, string | boolean>,
  status: number,
) =>
  Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });

const getClientIp = (request: Request) => {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() ?? "unknown";
  }

  return request.headers.get("x-real-ip") ?? "unknown";
};

const isOriginAllowed = (request: Request) => {
  const requestOrigin = new URL(request.url).origin;
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  if (!origin && !referer) {
    return false;
  }

  if (origin && origin !== requestOrigin) {
    return false;
  }

  if (referer) {
    try {
      if (new URL(referer).origin !== requestOrigin) {
        return false;
      }
    } catch {
      return false;
    }
  }

  return true;
};

const isRateLimited = (key: string) => {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recentRequests =
    rateLimitStore.get(key)?.filter((timestamp) => timestamp > windowStart) ?? [];

  if (recentRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(key, recentRequests);
    return true;
  }

  recentRequests.push(now);
  rateLimitStore.set(key, recentRequests);
  return false;
};

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is missing");
    return jsonResponse({ error: "Service indisponible" }, 503);
  }

  if (!isOriginAllowed(request)) {
    return jsonResponse({ error: "Requête non autorisée" }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");

  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_SIZE) {
    return jsonResponse({ error: "Payload trop volumineux" }, 413);
  }

  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return jsonResponse(
      { error: "Trop de tentatives, réessaie dans quelques minutes" },
      429,
    );
  }

  try {
    const body = await request.json();
    const validation = pcBlueprintFormSchema.safeParse(body);

    if (!validation.success) {
      return jsonResponse({ error: "Formulaire invalide" }, 400);
    }

    //Vérication anti-spam
    if (validation.data.website) {
      return jsonResponse({ success: true }, 200);
    }

    const { data, error } = await resend.emails.send({
      from: "notification@pcblueprint.fr",
      to: [process.env.NOTIFICATION_EMAIL ?? "contact@blueprint.fr"],
      subject: "Notification de Requête",
      react: EmailTemplate(validation.data),
    });

    if (error) {
      console.error("Error sending email:", error);
      return jsonResponse({ error: "Envoi impossible pour le moment" }, 502);
    }

    return Response.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    return jsonResponse({ error: "Une erreur inattendue est survenue" }, 500);
  }
}
