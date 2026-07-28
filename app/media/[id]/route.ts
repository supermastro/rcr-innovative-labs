import { getRuntimeEnv } from "../../runtime-env";

export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  try{
    const env=getRuntimeEnv();
    const row=await env.DB.prepare("SELECT object_key, content_type FROM media WHERE id = ?").bind(id).first<{object_key:string;content_type:string}>();
    if(!row)return new Response("File non trovato",{status:404});
    const object=await env.BUCKET.get(row.object_key);if(!object)return new Response("File non trovato",{status:404});
    return new Response(object.body,{headers:{"content-type":row.content_type,"cache-control":"public, max-age=31536000, immutable"}});
  }catch{return new Response("File non trovato",{status:404})}
}
