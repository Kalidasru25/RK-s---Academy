export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405 })
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL
  if (!webhookUrl) {
    return Response.json(
      { error: 'Admissions webhook is not configured yet. Add GOOGLE_SHEETS_WEBHOOK_URL in Netlify.' },
      { status: 503 }
    )
  }

  let payload
  try {
    payload = await req.json()
  } catch {
    return Response.json({ error: 'Invalid form submission.' }, { status: 400 })
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload) || Object.keys(payload).length === 0) {
    return Response.json({ error: 'Submission data is required.' }, { status: 400 })
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString()
      })
    })

    if (!res.ok) {
      return Response.json(
        { error: 'Could not save enquiry to Google Sheets.' },
        { status: 502 }
      )
    }

    return Response.json({
      ok: true,
      message: 'Enquiry submitted successfully.'
    })
  } catch {
    return Response.json(
      { error: 'Unable to reach Google Sheets right now. Please contact via WhatsApp.' },
      { status: 502 }
    )
  }
}