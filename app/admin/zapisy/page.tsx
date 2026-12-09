"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

type Consent = {
  id: string;
  created_at: string;
  email: string;
  source: string;
  category: string | null;
  consent_version: string;
};

export default function AdminZapisyPage() {
  const [rows, setRows] = useState<Consent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("marketing_consents")
      .select("id, created_at, email, source, category, consent_version")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else if (data) setRows(data as Consent[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function remove(id: string) {
    if (!window.confirm("Usunąć ten zapis z bazy? (Z Resend usuń kontakt osobno.)")) return;
    const supabase = createClient();
    await supabase.from("marketing_consents").delete().eq("id", id);
    load();
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString("pl-PL", {
      day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  }

  function exportCsv() {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const lines = [
      "email;zrodlo;kategoria;data;wersja_zgody",
      ...rows.map((r) => [r.email, r.source, r.category || "", r.created_at, r.consent_version].map(esc).join(";")),
    ];
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fidens-zapisy-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) return <p className="text-sm text-gray-500">Wczytywanie...</p>;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold" style={{ color: "#1B2A4A" }}>
          Zapisy na powiadomienia ({rows.length})
        </h1>
        <button
          type="button"
          onClick={exportCsv}
          disabled={rows.length === 0}
          className="rounded-md px-3 py-1.5 text-xs font-medium text-white cursor-pointer disabled:opacity-50"
          style={{ backgroundColor: "#1B2A4A" }}
        >
          Pobierz CSV
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {rows.length === 0 && !error && <p className="text-sm text-gray-500">Brak zapisów.</p>}

      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center justify-between gap-2 rounded-lg border bg-white p-3" style={{ borderColor: "#e8eaed" }}>
            <div>
              <p className="text-sm font-medium text-gray-900">{r.email}</p>
              <p className="text-xs text-gray-500">
                {formatDate(r.created_at)} · źródło: {r.source}{r.category ? ` (${r.category})` : ""} · zgoda {r.consent_version}
              </p>
            </div>
            <button
              type="button"
              onClick={() => remove(r.id)}
              className="shrink-0 rounded-full px-3 py-1 text-xs font-medium text-white cursor-pointer"
              style={{ backgroundColor: "#dc2626" }}
            >
              Usuń
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
