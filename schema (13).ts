import { headers } from "next/headers";
import { getRuntimeEnv } from "./runtime-env";

export const ADMIN_SESSION_COOKIE = "rcr_admin_session";

function configuredCredentials() {
  const env = getRuntimeEnv();
  return {
    username: String(env.ADMIN_USERNAME ?? ""),
    password: String(env.ADMIN_PASSWORD ?? ""),
  };
}

function constantTimeEqual(left: string, right: string) {
  const size = Math.max(left.length, right.length);
  let difference = left.length ^ right.length;
  for (let index = 0; index < size; index += 1) {
    difference |= (left.charCodeAt(index) || 0) ^ (right.charCodeAt(index) || 0);
  }
  return difference === 0;
}

async function sessionToken() {
  const { username, password } = configuredCredentials();
  if (!username || !password) return "";
  const bytes = new TextEncoder().encode(`${username}:${password}:rcr-admin-session-v1`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

export async function validAdminCredentials(username: string, password: string) {
  const configured = configuredCredentials();
  return Boolean(configured.username && configured.password)
    && constantTimeEqual(username, configured.username)
    && constantTimeEqual(password, configured.password);
}

export async function createAdminSessionToken() {
  return sessionToken();
}

export async function hasAdminSession(request?: Request) {
  const cookieHeader = request?.headers.get("cookie") ?? (await headers()).get("cookie") ?? "";
  const cookie = cookieHeader
    .split(";")
    .map((value) => value.trim().split("="))
    .find(([name]) => name === ADMIN_SESSION_COOKIE)?.[1] ?? "";
  const expected = await sessionToken();
  return Boolean(expected) && constantTimeEqual(cookie, expected);
}
