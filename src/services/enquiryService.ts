/**
 * Frontend service abstraction for enquiries and demo requests.
 * Currently simulates submission in the browser with client-side validation.
 * Future backend integration: replace `submitEnquiry` body with `fetch('/api/enquiries', ...)`
 * without changing form components.
 */

export interface EnquiryPayload {
  fullName: string;
  companyName: string;
  businessEmail: string;
  enquiryType: string;
  subject: string;
  message: string;
  source?: 'contact-form' | 'demo-modal';
}

export interface EnquiryResponse {
  ok: boolean;
  referenceId: string;
  submittedAt: string;
  mode: 'frontend-simulation';
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResponse> {
  // Simulated network delay for realistic frontend feedback.
  await new Promise((resolve) => setTimeout(resolve, 650));

  const randomSuffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return {
    ok: Boolean(payload.fullName && payload.businessEmail),
    referenceId: `NSA-SIM-${randomSuffix}`,
    submittedAt: new Date().toISOString(),
    mode: 'frontend-simulation',
  };
}
