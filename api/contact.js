/**
 * Receives the site's contact forms and stores them in the founders' private dashboard (QG Vik, "Candidatures").
 * Vercel serves this file at /api/contact.
 * The key below is Supabase's publishable key: it can only add a message (function `site_send`), never read one.
 */
const QG = 'https://jvptwclrlxiyzahmqbbx.supabase.co';
const KEY = 'sb_publishable_7i9X3OgwGk4ReGzOsaCRAA_Vqm0479e';
const LIMITS = { name: 120, email: 200, link: 500, subject: 80, message: 5000 };

const line = (value) => value.replace(/[\r\n]+/g, ' ');

export async function POST(request) {
  const json = (request.headers.get('content-type') || '').includes('application/json');
  const answer = (status, text) => (json ? Response.json({ ok: status < 300 }, { status }) : new Response(text, { status }));

  // Only the site's own pages may use this address.
  const origin = request.headers.get('origin');
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get('host'))) return answer(403, 'Forbidden');

  let raw;
  try {
    raw = json ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return answer(400, 'Bad request');
  }
  const field = (name) => (typeof raw?.[name] === 'string' ? raw[name].trim() : '');
  // A field people cannot see: only robots fill it in.
  if (field('website')) return answer(200, 'Thank you.');

  const data = Object.fromEntries(Object.keys(LIMITS).map((name) => [name, field(name)]));
  const tooLong = Object.entries(LIMITS).some(([name, max]) => data[name].length > max);
  if (!data.name || !data.message || tooLong || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return answer(400, 'Please fill in every field.');

  const saved = await fetch(`${QG}/rest/v1/rpc/site_send`, {
    method: 'POST',
    headers: { apikey: KEY, 'content-type': 'application/json' },
    body: JSON.stringify({
      p_kind: field('kind') === 'career' ? 'career' : 'work',
      p_locale: field('locale') === 'fr' ? 'fr' : 'en',
      p_subject: data.subject,
      p_name: line(data.name),
      p_email: data.email,
      p_link: data.link,
      p_message: data.message,
    }),
    signal: AbortSignal.timeout(10000),
  }).then(async (r) => r.ok && (await r.json()) === true, () => false);
  if (!saved) {
    console.error('The message was not saved.');
    return answer(502, 'Please write to us by email.');
  }
  return answer(200, 'Thank you. Your message was sent.');
}
