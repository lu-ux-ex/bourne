import 'server-only'

export type Enquiry = {
  name: string
  email: string
  phone: string
  area: string
  job: string
  message: string
  marketingOptIn: boolean
}

const RESEND_URL = 'https://api.resend.com/emails'

export async function deliverEnquiry(enquiry: Enquiry): Promise<{ ok: boolean }> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.ENQUIRY_TO
  const from = process.env.ENQUIRY_FROM
  if (!apiKey || !to || !from) {
    console.error('Enquiry delivery is not configured: set RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM.')
    return { ok: false }
  }

  const receivedAt = new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })
  const text = [
    `New quote request from the website (${receivedAt})`,
    '',
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || 'Not given'}`,
    `Area: ${enquiry.area}`,
    `Type of job: ${enquiry.job}`,
    '',
    'About the job:',
    enquiry.message,
    '',
    `Marketing emails: ${enquiry.marketingOptIn ? 'Yes, opted in on the form' : 'No'}`,
    '',
    'Reply to this email to answer the customer directly.',
  ].join('\n')

  try {
    const res = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: enquiry.email,
        subject: `Quote request: ${enquiry.job}, ${enquiry.area}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      console.error(`Enquiry delivery failed with status ${res.status}.`)
      return { ok: false }
    }
    return { ok: true }
  } catch {
    console.error('Enquiry delivery failed: the email service could not be reached.')
    return { ok: false }
  }
}
