import Link from "next/link";
import { getRuntimeEnv } from "../runtime-env";
import { ensureCms } from "./cms";
import CreateFolderForm from "./admin-form";
import { hasAdminSession } from "../admin-auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

type Folder = {slug:string;title:string;category:string;summary:string;cover_media_id:string|null;media_count:number};

export default async function AdminPage(){
  if(!await hasAdminSession())redirect("/admin/login");
  await ensureCms();
  const env=getRuntimeEnv();
  const rows=await env.DB.prepare(
    "SELECT p.slug,p.title,p.category,p.summary,p.cover_media_id,COUNT(m.id) AS media_count FROM projects p LEFT JOIN media m ON m.project_slug=p.slug GROUP BY p.slug ORDER BY p.created_at DESC",
  ).all<Folder>();
  return <main className="admin-page">
    <header><div><p className="kicker">Area riservata</p><h1>Archivio lavori</h1><p>Ogni scheda è una cartella: aprila per aggiungere foto, video e descrizioni.</p></div><div className="admin-head-actions"><Link href="/">Vedi sito</Link></div></header>
    <CreateFolderForm />
    <section className="folder-section">
      <div className="folder-heading"><div><p className="kicker">Le tue cartelle</p><h2>Lavori e progetti</h2></div><span>{rows.results.length} cartelle</span></div>
      <div className="folder-grid">
        {rows.results.map(folder=><Link className="folder-card" href={`/admin/lavori/${folder.slug}`} key={folder.slug}>
          <div className="folder-cover">{folder.cover_media_id?<img src={`/media/${folder.cover_media_id}`} alt="" />:<span>{folder.title.slice(0,2).toUpperCase()}</span>}<i>{folder.media_count} contenuti</i></div>
          <div className="folder-info"><small>{folder.category}</small><h3>{folder.title}</h3><p>{folder.summary}</p><strong>Apri cartella →</strong></div>
        </Link>)}
      </div>
    </section>
  </main>;
}
