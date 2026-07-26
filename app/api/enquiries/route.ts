import { NextResponse } from "next/server";

import { sendEnquiryEmail } from "@/lib/email";
import { createEnquiry } from "@/lib/enquiry-store";
import type { EnquiryPayload } from "@/types";

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message:
      "Aarambh Realty enquiry API is ready. Send POST requests to create enquiries.",
    requiredFields: ["name", "phone"],
    optionalFields: [
      "email",
      "requirement",
      "message",
      "propertyTitle",
      "propertySlug",
      "source"
    ]
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;
    const name = clean(body.name);
    const phone = clean(body.phone);

    if (!name || !phone) {
      return NextResponse.json(
        {
          ok: false,
          message: "Name and phone number are required."
        },
        { status: 400 }
      );
    }

    const enquiry = await createEnquiry({
      name,
      phone,
      email: clean(body.email) || undefined,
      requirement: clean(body.requirement) || undefined,
      message: clean(body.message) || undefined,
      propertyTitle: clean(body.propertyTitle) || undefined,
      propertySlug: clean(body.propertySlug) || undefined,
      source: body.source ?? "website-form"
    });

    let emailSent = false;

    try {
      const emailResult = await sendEnquiryEmail(enquiry);
      emailSent = emailResult.sent;
    } catch (error) {
      console.error("Failed to send enquiry email", error);
    }

    return NextResponse.json({ ok: true, enquiry, emailSent }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid enquiry request."
      },
      { status: 400 }
    );
  }
}
