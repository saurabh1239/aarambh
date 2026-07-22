import { NextResponse } from "next/server";

import { createProperty } from "@/lib/admin-storage";
import { requireAdmin } from "@/lib/admin-auth";
import {
  buildPropertyFromInput,
  getAllProperties,
  type PropertyFormInput
} from "@/lib/property-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  return NextResponse.json({ properties: await getAllProperties() });
}

export async function POST(request: Request) {
  const authError = await requireAdmin();
  if (authError) return authError;

  const body = (await request.json()) as PropertyFormInput;
  const property = buildPropertyFromInput(body);
  await createProperty(property);

  return NextResponse.json({ ok: true, property }, { status: 201 });
}
