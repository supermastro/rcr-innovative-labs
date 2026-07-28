import { getRuntimeEnv } from "../../../runtime-env";
import { ensureCms } from "../../../admin/cms";
import { hasAdminSession } from "../../../admin-auth";

async function authorized(request?:Request){
  return hasAdminSession(request);
}
export async function POST(request:Request){
  if(!await authorized(request))return Response.json({error:"Accesso non autorizzato"},{status:401});
  await ensureCms();
  const env=getRuntimeEnv(),data=await request.formData(),file=data.get("file"),projectSlug=String(data.get("projectSlug")??"").trim().toLowerCase(),caption=String(data.get("caption")??"").trim(),setAsCover=data.get("setAsCover")==="1";
  if(!(file instanceof File)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(projectSlug))return Response.json({error:"File o progetto non valido"},{status:400});
  const project=await env.DB.prepare("SELECT slug FROM projects WHERE slug=?").bind(projectSlug).first();
  if(!project)return Response.json({error:"La cartella del progetto non esiste"},{status:404});
  const allowed=file.type.startsWith("image/")||["video/mp4","video/webm","application/pdf"].includes(file.type);
  if(!allowed)return Response.json({error:"Formato non supportato"},{status:415});
  if(setAsCover&&!file.type.startsWith("image/"))return Response.json({error:"La copertina deve essere una fotografia"},{status:400});
  const id=crypto.randomUUID(),safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,"-"),key=`projects/${projectSlug}/${id}-${safeName}`;
  await env.BUCKET.put(key,file.stream(),{httpMetadata:{contentType:file.type}});
  await env.DB.prepare("INSERT INTO media (id,project_slug,object_key,file_name,content_type,caption,sort_order,created_at) VALUES (?,?,?,?,?,?,0,?)").bind(id,projectSlug,key,file.name,file.type,caption,new Date().toISOString()).run();
  if(setAsCover)await env.DB.prepare("UPDATE projects SET cover_media_id=? WHERE slug=?").bind(id,projectSlug).run();
  else if(file.type.startsWith("image/"))await env.DB.prepare("UPDATE projects SET cover_media_id=COALESCE(cover_media_id,?) WHERE slug=?").bind(id,projectSlug).run();
  return Response.json({id,url:`/media/${id}`},{status:201});
}

export async function DELETE(request:Request){
  if(!await authorized(request))return Response.json({error:"Accesso non autorizzato"},{status:401});
  await ensureCms();
  const id=new URL(request.url).searchParams.get("id")??"";
  if(!id)return Response.json({error:"Contenuto non valido"},{status:400});
  const env=getRuntimeEnv();
  const media=await env.DB.prepare("SELECT id,project_slug,object_key FROM media WHERE id=?").bind(id).first<{id:string;project_slug:string;object_key:string}>();
  if(!media)return Response.json({error:"Contenuto non trovato"},{status:404});
  await env.BUCKET.delete(media.object_key);
  await env.DB.prepare("DELETE FROM media WHERE id=?").bind(id).run();
  const project=await env.DB.prepare("SELECT cover_media_id FROM projects WHERE slug=?").bind(media.project_slug).first<{cover_media_id:string|null}>();
  if(project?.cover_media_id===id){
    const replacement=await env.DB.prepare("SELECT id FROM media WHERE project_slug=? AND content_type LIKE 'image/%' ORDER BY sort_order ASC,created_at DESC LIMIT 1").bind(media.project_slug).first<{id:string}>();
    await env.DB.prepare("UPDATE projects SET cover_media_id=? WHERE slug=?").bind(replacement?.id??null,media.project_slug).run();
  }
  return Response.json({ok:true});
}
