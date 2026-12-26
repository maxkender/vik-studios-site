/**
 * Receives the site's contact forms and emails them to the founders through Brevo.
 * Vercel serves this file at /api/contact. Two settings, in Vercel > Settings > Environment Variables:
 *   BREVO_API_KEY   the Brevo API key (required: without it the form offers to send an email instead)
 *   CONTACT_FROM    the sender, an address verified in Brevo (optional, default below)
 */
const TO = ['maximilien@vikstudios.com', 'adrien@vikstudios.com'];
const FROM = process.env.CONTACT_FROM || 'maximilien@vikstudios.com';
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

  const key = process.env.BREVO_API_KEY;
  if (!key) {
    console.error('BREVO_API_KEY is not set: the message was not sent.');
    return answer(503, 'Please write to us by email.');
  }

  const career = field('kind') === 'career';
  const sent = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'vikstudios.com', email: FROM },
      to: TO.map((email) => ({ email })),
      replyTo: { email: data.email, name: line(data.name) },
      subject: line(`${career ? 'Candidature' : 'Contact'} : ${data.subject} (${data.name})`),
      textContent: [data.message, data.link && `Lien : ${data.link}`, `${data.name}\n${data.email}`].filter(Boolean).join('\n\n'),
    }),
    signal: AbortSignal.timeout(10000),
  }).catch((error) => ({ ok: false, status: error.name }));
  if (!sent.ok) {
    console.error('Brevo refused the message:', sent.status);
    return answer(502, 'Please write to us by email.');
  }
  return answer(200, 'Thank you. Your message was sent.');
}
