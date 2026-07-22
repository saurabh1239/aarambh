import { createHash } from "node:crypto";

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const cookieName = "aarambh_admin";

export function getAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME ?? "admin",
    password: process.env.ADMIN_PASSWORD ?? "Aarambh@123",
    secret: process.env.ADMIN_SESSION_SECRET ?? "aarambh-local-admin-secret"
  };
}

function getSessionToken() {
  const credentials = getAdminCredentials();

  return createHash("sha256")
    .update(`${credentials.username}:${credentials.password}:${credentials.secret}`)
    .digest("hex");
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get(cookieName)?.value === getSessionToken();
}

export async function requireAdmin() {
  if (await isAdminAuthenticated()) {
    return null;
  }

  return NextResponse.json(
    { ok: false, message: "Admin login required." },
    { status: 401 }
  );
}

export async function setAdminCookie(response: NextResponse) {
  response.cookies.set(cookieName, getSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8
  });

  return response;
}

export function clearAdminCookie(response: NextResponse) {
  response.cookies.set(cookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0
  });

  return response;
}
