import Link from "next/link";
import { redirect } from "next/navigation";
import { hasAdminSession } from "../../admin-auth";
import AdminLoginForm from "./login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await hasAdminSession()) redirect("/admin");
  return <main className="admin-login-page"><div>
    <Link className="login-back" href="/">← Torna al sito</Link>
    <p className="kicker">Area riservata</p>
    <h1>Accesso amministratore</h1>
    <p>Inserisci le credenziali riservate per gestire cartelle, fotografie, video e descrizioni.</p>
    <AdminLoginForm />
  </div></main>;
}
