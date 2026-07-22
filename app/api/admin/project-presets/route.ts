import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/admin-auth";
import { projectPresets } from "@/lib/project-presets";

export const runtime = "nodejs";

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  return NextResponse.json({ presets: projectPresets });
}
