import crypto from 'node:crypto'

const verifyPasscode = (input, expected) => {
  const a = crypto.createHash('sha256').update(String(input)).digest()
  const b = crypto.createHash('sha256').update(String(expected)).digest()
  return crypto.timingSafeEqual(a, b)
}

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405 })
  }

  const expected = process.env.ADMIN_PASSCODE
  if (!expected) {
    return Response.json(
      { error: 'ADMIN_PASSCODE is not configured in Netlify environment variables.' },
      { status: 500 }
    )
  }

  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const passcode = typeof body?.passcode === 'string' ? body.passcode : ''
  if (!passcode || !verifyPasscode(passcode, expected)) {
    return Response.json({ error: 'Invalid passcode.' }, { status: 401 })
  }

  return Response.json({
    ok: true,
    config: {
      sheetsWebhookConfigured: Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL),
      checkedAt: new Date().toISOString()
    }
  })
}