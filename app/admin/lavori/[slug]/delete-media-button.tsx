"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteMediaButton({ id, label }: { id: string; label: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function remove() {
    if (!window.confirm(`Eliminare definitivamente “${label}” dalla galleria?`)) return;
    setBusy(true);
    const response = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!response.ok) {
      const result = await response.json() as { error?: string };
      window.alert(result.error ?? "Non è stato possibile eliminare il contenuto.");
      setBusy(false);
      return;
    }
    router.refresh();
  }
  return <button className="delete-media" type="button" onClick={remove} disabled={busy}>
    {busy ? "Eliminazione…" : "Elimina contenuto"}
  </button>;
}
