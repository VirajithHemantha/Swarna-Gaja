export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Apps Script web app for the Kasun & Nisansala sheet (google-apps-script/code.gs).
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbymlJF796nqYk8Z_UTd3MCo6soFRw2j4Yl3yLIPxAeYR_D2u8rOAsDtm3k84GPOi3UW6g/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing GOOGLE_SCRIPT_URL');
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
