import Link from "next/link";
import { notFound } from "next/navigation";
import { getRuntimeEnv } from "../../../runtime-env";
import { ensureCms } from "../../cms";
import UploadForm from "./upload-form";
import DeleteMediaButton from "./delete-media-button";
import { hasAdminSession } from "../../../admin-auth";
import { redirect } from "next/navigation";

export const dynamic="force-dynamic";
type Project={slug:string;title:string;category:string;summary:string;body:string;cover_media_id:string|null};
type Media={id:string;file_name:string;content_type:string;caption:string;created_at:string};

export default async function AdminFolder({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params,env=getRuntimeEnv();
  if(!await hasAdminSession())redirect("/admin/login");
  await ensureCms();
  const project=await env.DB.prepare("SELECT slug,title,category,summary,body,cover_media_id FROM projects WHERE slug=?").bind(slug).first<Project>();
  if(!project)notFound();
  const media=await env.DB.prepare("SELECT id,file_name,content_type,caption,created_at FROM media WHERE project_slug=? ORDER BY sort_order ASC,created_at DESC").bind(slug).all<Media>();
  return <main className="admin-page folder-page">
    <header className="folder-top"><div><Link href="/admin">← Tutte le cartelle</Link><p className="kicker">{project.category}</p><h1>{project.title}</h1><p>{project.summary}</p></div><Link href={`/lavori/${project.slug}`}>Apri pagina pubblica ↗</Link></header>
    <div className="folder-workspace">
      <UploadForm slug={slug}/>
      <section className="media-library">
        <div className="folder-heading"><div><p className="kicker">Contenuti</p><h2>Galleria della cartella</h2></div><span>{media.results.length} file</span></div>
        {media.results.length===0?<div className="empty-folder"><strong>La cartella è vuota</strong><p>Carica la prima fotografia e impostala come copertina.</p></div>:
        <div className="media-grid">{media.results.map(item=><article key={item.id} className={project.cover_media_id===item.id?"is-cover":""}>
          <div className="media-preview">
            {item.content_type.startsWith("image/")&&<img src={`/media/${item.id}`} alt={item.caption||item.file_name}/>}
            {item.content_type.startsWith("video/")&&<video controls preload="metadata" src={`/media/${item.id}`} />}
            {item.content_type==="application/pdf"&&<a href={`/media/${item.id}`} target="_blank">PDF<br/><small>{item.file_name}</small></a>}
            {project.cover_media_id===item.id&&<span>Copertina</span>}
          </div>
          <p>{item.caption||"Nessuna descrizione"}</p>
          <DeleteMediaButton id={item.id} label={item.caption||item.file_name}/>
        </article>)}</div>}
      </section>
    </div>
  </main>;
}
