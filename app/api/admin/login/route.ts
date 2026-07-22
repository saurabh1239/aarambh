import { NextResponse } from "next/server";

import { getAdminCredentials, setAdminCookie } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    username?: string;
    password?: string;
  };
  const credentials = getAdminCredentials();

  if (
    body.username === credentials.username &&
    body.password === credentials.password
  ) {
    return setAdminCookie(NextResponse.json({ ok: true }));
  }

  return NextResponse.json(
    { ok: false, message: "Invalid username or password." },
    { status: 401 }
  );
}
