"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateFolderForm() {
  const router=useRouter(),[message,setMessage]=useState("");
  async function submitProject(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setMessage("Creazione cartella in corso…");
    const form=new FormData(event.currentTarget);
    const response=await fetch("/api/admin/projects",{method:"POST",body:form});
    const result=await response.json() as {error?:string;slug?:string};
    if(!response.ok){setMessage(result.error??"Errore durante il salvataggio");return}
    event.currentTarget.reset();router.push(`/admin/lavori/${result.slug}`);router.refresh();
  }
  return <section className="create-folder">
    <details>
      <summary><span>＋</span><div><strong>Crea una nuova cartella</strong><small>Aggiungi un lavoro con copertina e descrizione</small></div></summary>
      <form onSubmit={submitProject}>
        <div className="form-columns">
          <label>Titolo del lavoro<input name="title" required /></label>
          <label>Indirizzo pagina<input name="slug" placeholder="es. laboratorio-robotica" required pattern="[a-z0-9-]+" /></label>
          <label>Categoria<input name="category" placeholder="STEM · Robotica" required /></label>
          <label>Foto di copertina<input name="cover" type="file" accept="image/*" /></label>
        </div>
        <label>Breve descrizione<textarea name="summary" rows={3} required /></label>
        <label>Descrizione completa<textarea name="body" rows={7} required /></label>
        <button className="button primary" type="submit">Crea cartella</button>
        {message&&<p className="admin-message" role="status">{message}</p>}
      </form>
    </details>
  </section>;
}
