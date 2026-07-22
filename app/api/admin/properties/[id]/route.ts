import { NextResponse } from "next/server";

import { deleteProperty, upsertProperty } from "@/lib/admin-storage";
import { requireAdmin } from "@/lib/admin-auth";
import {
  buildPropertyFromInput,
  getPropertyById,
  type PropertyFormInput
} from "@/lib/property-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(request: Request, { params }: RouteContext) {
  const authError = await requireAdmin();
  if (authError) return authError;

  const { id } = await params;
  const existing = await getPropertyById(id);

  if (!existing) {
    return NextResponse.json(
      { ok: false, message: "Property not found." },
      { status: 404 }
    );
  }

  const body = (await request.json()) as PropertyFormInput;
  const property = buildPropertyFromInput({ ...body, id }, existing);
  await upsertProperty(property);

  return NextResponse.json({ ok: true, property });
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const authError = await requireAdmin();
  if (authError) return authError;

  const { id } = await params;
  await deleteProperty(id);

  return NextResponse.json({ ok: true });
}
