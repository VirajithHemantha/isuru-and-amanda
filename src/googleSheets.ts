export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

/**
 * Apps Script web app URL for the Isuru & Amanda sheet (google-apps-script/code.gs).
 * Set VITE_GOOGLE_SCRIPT_URL in .env / Vercel, or paste the /exec URL here.
 */
const GOOGLE_SCRIPT_URL: string = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing VITE_GOOGLE_SCRIPT_URL');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify({ ...payload, submittedAt: new Date().toISOString() }));

  // Apps Script web apps don't send CORS headers. no-cors still delivers the request,
  // but the response is opaque, so a network error is the only failure we can detect.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: body.toString(),
  });
}
