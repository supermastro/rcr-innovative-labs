import Link from "next/link";
import { notFound } from "next/navigation";
import { seedProjects, type Project } from "../../data";
import { getRuntimeEnv } from "../../runtime-env";

export const dynamic = "force-dynamic";

async function loadProject(slug: string): Promise<Project | null> {
  const seeded = seedProjects.find((project) => project.slug === slug);
  if (seeded) return seeded;
  try {
    const env = getRuntimeEnv();
    const row = await env.DB.prepare(
      "SELECT slug, title, category, summary, body FROM projects WHERE slug = ? AND published = 1",
    ).bind(slug).first<{slug:string;title:string;category:string;summary:string;body:string}>();
    if (!row) return null;
    return {...row, body: row.body.split("\n").filter(Boolean), highlights: []};
  } catch {
    return null;
  }
}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const project = await loadProject(slug);
  if (!project) notFound();
  let media:{id:string;content_type:string;caption:string;file_name:string}[]=[];
  try {
    const result=await getRuntimeEnv().DB.prepare("SELECT id,content_type,caption,file_name FROM media WHERE project_slug=? ORDER BY sort_order ASC,created_at DESC").bind(slug).all<{id:string;content_type:string;caption:string;file_name:string}>();
    media=result.results;
  } catch {}
  return (
    <main className="detail-page">
      <header className="detail-nav"><Link href="/#lavori">← Tutti i lavori</Link><Link href="/">RCR Innovative Labs ETS APS</Link></header>
      <section className="detail-hero">
        <p className="kicker">{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </section>
      <section className="detail-body">
        <div>{project.body.map((p)=><p key={p}>{p}</p>)}</div>
        <aside><h2>In evidenza</h2>{project.highlights.length ? <ul>{project.highlights.map(x=><li key={x}>{x}</li>)}</ul> : <p>Progetto RCR Innovative Labs ETS APS.</p>}</aside>
      </section>
      {media.length>0&&<section className="public-gallery">
        <p className="kicker">Foto e materiali</p><h2>Galleria del progetto</h2>
        <div className="public-media-grid">{media.map(item=><article key={item.id}>
          {item.content_type.startsWith("image/")&&<img src={`/media/${item.id}`} alt={item.caption||item.file_name}/>}
          {item.content_type.startsWith("video/")&&<video controls preload="metadata" src={`/media/${item.id}`} />}
          {item.content_type==="application/pdf"&&<a href={`/media/${item.id}`} target="_blank">Apri il documento PDF ↗</a>}
          {item.caption&&<p>{item.caption}</p>}
        </article>)}</div>
      </section>}
      <section className="detail-cta"><h2>Vuoi collaborare a questo progetto?</h2><a className="button primary" href="mailto:info@mrlegno.com">Contattaci →</a></section>
    </main>
  );
}
