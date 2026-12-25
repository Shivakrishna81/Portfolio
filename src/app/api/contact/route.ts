// Where form messages arrive. This must be the address the Resend account was created with,
// because Resend's shared sender only delivers there until a domain is verified.
const inbox = 'shivapatelworkpurpose@gmail.com';

const limits = { name: 100, email: 200, phone: 40, message: 5000 };

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

/** Emails a contact form message to the site owner through Resend. */
export async function POST(request: Request) {
  const input: Record<string, unknown> | null = await request.json().catch(() => null);
  if (!input || typeof input !== 'object') return reply(400, 'The message could not be read.');

  // Visitors never see this field, so only bots fill it in.
  if (input.fax) return reply(200);

  const read = (field: keyof typeof limits) => String(input[field] ?? '').trim().slice(0, limits[field]);
  const name = read('name').replace(/\s+/g, ' ');
  const email = read('email');
  const phone = read('phone');
  const message = read('message');
  if (!name || !message || !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(email)) {
    return reply(400, 'Please fill in your name, a valid email address and a message.');
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('Contact form: RESEND_API_KEY is not set.');
    return reply(503, 'The form is not available right now.');
  }

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Portfolio <onboarding@resend.dev>',
        to: [inbox],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not given'}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (sent.ok) return reply(200);
    console.error(`Contact form: Resend answered ${sent.status}.`, await sent.text());
  } catch (error) {
    console.error('Contact form: Resend could not be reached.', error);
  }
  return reply(502, 'Your message could not be sent.');
}
