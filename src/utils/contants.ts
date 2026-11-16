export const DIALER_TO_IFRAME_EVENT_PREFIX = "jc-dialer-";
export const IFRAME_TO_CLIENT_EVENT_PREFIX = "jc-app-";
export const IFRAME_URL = "https://app.justcall.io/dialer";

/**
 * Resolves the dialer iframe URL and the origin used as the postMessage
 * target. Defaults to the US dialer (IFRAME_URL). A custom `dialerUrl` (e.g.
 * the AU region's "https://app.au.justcall.io/dialer") must be an absolute
 * https URL; anything else returns null.
 */
export function resolveDialerUrl(
  dialerUrl?: string
): { url: string; origin: string } | null {
  const raw = dialerUrl ?? IFRAME_URL;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    return { url: parsed.href, origin: parsed.origin };
  } catch {
    return null;
  }
}
export const IFRAME_ALLOWED_PERMISSIONS =
  "microphone; autoplay; clipboard-read; clipboard-write;";

export const validEmittableEvents = [
  "call-ringing",
  "call-answered",
  "call-ended",
  "sms-received",
] as const;

export const validEvents = [
  ...validEmittableEvents,
  "logged-in-status",
  "is-logged-in",
] as const;

export const isLoggedIn = ["true", "false"] as const;

export const callDirections = ["inbound", "outbound"] as const;
