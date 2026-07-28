import { getRuntimeEnv } from "../../../runtime-env";
import { ensureCms } from "../../../admin/cms";
import { hasAdminSession } from "../../../admin-auth";

async function authorized(request?:Request){
  return hasAdminSession(request);
}
export async function POST(request:Request){
  if(!await authorized(request))return Response.json({error:"Accesso non autorizzato"},{status:401});
  await ensureCms();
  const data=await request.formData(),env=getRuntimeEnv();
  const title=String(data.get("title")??"").trim(),slug=String(data.get("slug")??"").trim().toLowerCase(),category=String(data.get("category")??"").trim(),summary=String(data.get("summary")??"").trim(),body=String(data.get("body")??"").trim(),cover=data.get("cover");
  if(!title||!category||!summary||!body||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))return Response.json({error:"Controlla tutti i campi e l’indirizzo pagina"},{status:400});
  try{
    await env.DB.prepare("INSERT INTO projects (slug,title,category,summary,body,published,created_at) VALUES (?,?,?,?,?,1,?)").bind(slug,title,category,summary,body,new Date().toISOString()).run();
    if(cover instanceof File&&cover.size>0&&cover.type.startsWith("image/")){
      const id=crypto.randomUUID(),safeName=cover.name.replace(/[^a-zA-Z0-9._-]/g,"-"),key=`projects/${slug}/${id}-${safeName}`;
      await env.BUCKET.put(key,cover.stream(),{httpMetadata:{contentType:cover.type}});
      await env.DB.prepare("INSERT INTO media (id,project_slug,object_key,file_name,content_type,caption,sort_order,created_at) VALUES (?,?,?,?,?,'Copertina del progetto',0,?)").bind(id,slug,key,cover.name,cover.type,new Date().toISOString()).run();
      await env.DB.prepare("UPDATE projects SET cover_media_id=? WHERE slug=?").bind(id,slug).run();
    }
  }catch{return Response.json({error:"Esiste già un progetto con questo indirizzo"},{status:409})}
  return Response.json({slug},{status:201});
}
