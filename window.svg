import Link from "next/link";
import { seedProjects, type Project } from "../data";
import { getRuntimeEnv } from "../runtime-env";

export const dynamic = "force-dynamic";

async function projects(): Promise<Project[]> {
  try {
    const env = getRuntimeEnv();
    const rows = await env.DB.prepare("SELECT slug, title, category, summary, body FROM projects WHERE published = 1 ORDER BY created_at DESC").all<{slug:string;title:string;category:string;summary:string;body:string}>();
    return [...rows.results.map(r=>({...r,body:r.body.split("\n"),highlights:[]})), ...seedProjects];
  } catch { return seedProjects; }
}

export default async function WorksPage() {
  const items = await projects();
  return <main className="archive-page"><header className="detail-nav"><Link href="/">← Home</Link><strong>RCR Innovative Labs ETS APS</strong></header><section className="archive-head"><p className="kicker">Archivio</p><h1>Lavori e progetti</h1><p>Prototipi, percorsi educativi, ricerca ambientale e cooperazione europea.</p></section><section className="archive-grid">{items.map(p=><Link href={`/lavori/${p.slug}`} key={p.slug}><small>{p.category}</small><h2>{p.title}</h2><p>{p.summary}</p><strong>Apri →</strong></Link>)}</section></main>;
}
