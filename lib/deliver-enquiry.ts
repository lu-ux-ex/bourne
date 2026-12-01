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

// The single place to connect enquiry delivery (email or database).
// Until then it reports failure so visitors are never told a quote was sent when it was not.
export async function deliverEnquiry(_enquiry: Enquiry): Promise<{ ok: boolean }> {
  return { ok: false }
}
