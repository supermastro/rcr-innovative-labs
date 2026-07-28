"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function UploadForm({slug}:{slug:string}){
  const router=useRouter(),[message,setMessage]=useState("");
  async function upload(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setMessage("Caricamento in corso…");
    const form=new FormData(event.currentTarget);form.set("projectSlug",slug);
    const response=await fetch("/api/admin/media",{method:"POST",body:form});
    const result=await response.json() as {error?:string};
    if(!response.ok){setMessage(result.error??"Errore durante il caricamento");return}
    event.currentTarget.reset();setMessage("Contenuto caricato correttamente.");router.refresh();
  }
  return <form className="media-upload" onSubmit={upload}>
    <h2>Aggiungi un contenuto</h2>
    <label>Foto, video o PDF<input name="file" type="file" accept="image/*,video/mp4,video/webm,.pdf" required /></label>
    <label>Descrizione o didascalia<textarea name="caption" rows={3} placeholder="Spiega cosa mostra questo contenuto…" /></label>
    <label className="cover-check"><input name="setAsCover" type="checkbox" value="1" /> Usa questa foto come copertina della cartella</label>
    <button className="button primary" type="submit">Carica nella cartella</button>
    <p className="form-help">Puoi inserire immagini, video MP4/WebM e PDF. Per i video lunghi è preferibile YouTube.</p>
    {message&&<p className="admin-message" role="status">{message}</p>}
  </form>;
}
