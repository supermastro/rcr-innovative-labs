import { ADMIN_SESSION_COOKIE, createAdminSessionToken, validAdminCredentials } from "../../../admin-auth";

export async function POST(request: Request) {
  const data = await request.formData();
  if (!await validAdminCredentials(String(data.get("username") ?? ""), String(data.get("password") ?? ""))) {
    return Response.json({ error: "Nome utente o password non corretti." }, { status: 401 });
  }
  const token = await createAdminSessionToken();
  return Response.json({ ok: true }, { headers: {
    "set-cookie": `${ADMIN_SESSION_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=43200`,
    "cache-control": "no-store",
  }});
}
