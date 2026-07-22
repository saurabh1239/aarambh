import type { EnquiryPayload, EnquiryRecord } from "@/types";

export async function createEnquiry(
  payload: EnquiryPayload
): Promise<EnquiryRecord> {
  const enquiry: EnquiryRecord = {
    ...payload,
    id: `ENQ-${Date.now()}`,
    status: "new",
    createdAt: new Date().toISOString()
  };

  // Backend template hook:
  // Replace this in the next phase with Prisma, Supabase, MongoDB, or another DB.
  // Example future flow: validate payload -> save enquiry -> notify WhatsApp/email.
  return enquiry;
}
