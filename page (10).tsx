import { getRuntimeEnv } from "../runtime-env";
import { seedProjects } from "../data";

export async function ensureCms() {
  const env = getRuntimeEnv();
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, category TEXT NOT NULL, summary TEXT NOT NULL, body TEXT NOT NULL, cover_media_id TEXT, published INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS projects_slug_idx ON projects(slug)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, project_slug TEXT NOT NULL, object_key TEXT NOT NULL, file_name TEXT NOT NULL, content_type TEXT NOT NULL, caption TEXT NOT NULL DEFAULT '', sort_order INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS media_project_slug_idx ON media(project_slug)"),
  ]);
  for (const project of seedProjects) {
    await env.DB.prepare(
      "INSERT OR IGNORE INTO projects (slug,title,category,summary,body,published,created_at) VALUES (?,?,?,?,?,1,?)",
    ).bind(project.slug, project.title, project.category, project.summary, project.body.join("\n"), new Date().toISOString()).run();
  }
}
