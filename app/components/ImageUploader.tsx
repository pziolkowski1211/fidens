"use client";

import { useState, useEffect, useCallback } from "react";
import imageCompression from "browser-image-compression";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

import { importOtomotoPhotos } from "@/app/admin/ogloszenia/otomoto-photos-actions";

type ListingImage = {
  id: string;
  listing_id: string;
  storage_path: string;
  url: string;
  position: number;
  is_cover: boolean;
};

export default function ImageUploader({
  listingId,
  slug,
  otomotoUrl,
}: {
  listingId: string;
  slug: string;
  otomotoUrl?: string;
}) {
  const [images, setImages] = useState<ListingImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [dragOver, setDragOver] = useState(false);
  const [importingPhotos, setImportingPhotos] = useState(false);
  const [importPhotosMessage, setImportPhotosMessage] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [lastClicked, setLastClicked] = useState<number | null>(null);
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const loadImages = useCallback(async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("listing_images")
      .select("*")
      .eq("listing_id", listingId)
      .order("position", { ascending: true });

    if (!error && data) {
      setImages(data);
      // zaznaczenie zostaje tylko dla zdjec, ktore nadal istnieja
      setSelected((prev) => new Set(Array.from(prev).filter((id) => data.some((d) => d.id === id))));
    }
    setLoading(false);
  }, [listingId]);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);
    const supabase = createClient();

    let nextPosition =
      images.length > 0 ? Math.max(...images.map((i) => i.position)) + 1 : 0;
    const isFirstUpload = images.length === 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      try {
        const compressed = await imageCompression(file, {
          maxWidthOrHeight: 1600,
          maxSizeMB: 0.4,
          useWebWorker: true,
        });

        const safeName = file.name
          .toLowerCase()
          .replace(/[^a-z0-9.]+/g, "-");
        const path = `${slug}/${Date.now()}-${i}-${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from("listing-images")
          .upload(path, compressed);

        if (uploadError) {
          setError("Błąd uploadu: " + uploadError.message);
          continue;
        }

        const { data: publicUrlData } = supabase.storage
          .from("listing-images")
          .getPublicUrl(path);

        const { error: insertError } = await supabase
          .from("listing_images")
          .insert({
            listing_id: listingId,
            storage_path: path,
            url: publicUrlData.publicUrl,
            position: nextPosition,
            is_cover: isFirstUpload && i === 0,
          });

        if (insertError) {
          setError("Błąd zapisu zdjęcia: " + insertError.message);
        }

        nextPosition++;
      } catch {
        setError("Nie udało się skompresować zdjęcia: " + file.name);
      }
    }

    setUploading(false);
    loadImages();
  }

  async function handleImportOtomotoPhotos() {
    if (!otomotoUrl) return;
    setImportingPhotos(true);
    setImportPhotosMessage(null);
    setError(null);

    const result = await importOtomotoPhotos(listingId, slug, otomotoUrl);

    setImportingPhotos(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setImportPhotosMessage(
      `Zaimportowano ${result.imported} zdjęć` + (result.failed > 0 ? ` (${result.failed} nie udało się)` : "")
    );
    loadImages();
  }

  async function handleSetCover(imageId: string) {
    const supabase = createClient();

    await supabase
      .from("listing_images")
      .update({ is_cover: false })
      .eq("listing_id", listingId);

    await supabase
      .from("listing_images")
      .update({ is_cover: true })
      .eq("id", imageId);

    loadImages();
  }

  async function handleDelete(image: ListingImage) {
    const supabase = createClient();

    await supabase.storage.from("listing-images").remove([image.storage_path]);
    await supabase.from("listing_images").delete().eq("id", image.id);

    loadImages();
  }

  // Klik = zaznacz/odznacz zdjecie; Shift + klik = zaznacz caly zakres od ostatnio klikanego
  function toggleSelect(index: number, shift: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (shift && lastClicked !== null) {
        const from = Math.min(lastClicked, index);
        const to = Math.max(lastClicked, index);
        const add = !prev.has(images[index].id);
        for (let i = from; i <= to; i++) {
          if (add) next.add(images[i].id);
          else next.delete(images[i].id);
        }
      } else if (next.has(images[index].id)) {
        next.delete(images[index].id);
      } else {
        next.add(images[index].id);
      }
      return next;
    });
    setLastClicked(index);
  }

  async function handleBulkDelete() {
    const toDelete = images.filter((i) => selected.has(i.id));
    if (toDelete.length === 0) return;
    setBulkDeleting(true);
    setError(null);
    const supabase = createClient();

    const { error: dbError } = await supabase
      .from("listing_images")
      .delete()
      .in("id", toDelete.map((i) => i.id));

    if (dbError) {
      setError("Nie udało się usunąć zdjęć: " + dbError.message);
      setBulkDeleting(false);
      return;
    }

    await supabase.storage.from("listing-images").remove(toDelete.map((i) => i.storage_path));

    // jesli usunieto okladke, pierwsze pozostale zdjecie zostaje nowa okladka
    const remaining = images.filter((i) => !selected.has(i.id));
    if (remaining.length > 0 && !remaining.some((i) => i.is_cover)) {
      await supabase.from("listing_images").update({ is_cover: true }).eq("id", remaining[0].id);
    }

    setSelected(new Set());
    setLastClicked(null);
    setBulkDeleting(false);
    loadImages();
  }

  // Przeciaganie: zdjecie z pozycji "from" laduje na pozycji "to"; wszystkie pozycje zapisujemy od 0 bez luk
  async function handleReorder(from: number, to: number) {
    if (from === to) return;
    const reordered = [...images];
    const [moved] = reordered.splice(from, 1);
    reordered.splice(to, 0, moved);
    const next = reordered.map((img, i) => ({ ...img, position: i }));
    const before = new Map(images.map((img) => [img.id, img.position]));
    setImages(next);

    const supabase = createClient();
    const results = await Promise.all(
      next
        .filter((img) => before.get(img.id) !== img.position)
        .map((img) => supabase.from("listing_images").update({ position: img.position }).eq("id", img.id))
    );
    if (results.some((r) => r.error)) {
      setError("Nie udało się zapisać kolejności zdjęć");
      loadImages();
    }
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= images.length) return;

    const supabase = createClient();
    const current = images[index];
    const target = images[targetIndex];

    await supabase
      .from("listing_images")
      .update({ position: target.position })
      .eq("id", current.id);

    await supabase
      .from("listing_images")
      .update({ position: current.position })
      .eq("id", target.id);

    loadImages();
  }

  if (loading) {
    return <p className="text-sm text-gray-500">Wczytywanie zdjęć...</p>;
  }

  const arrowBtnClass =
    "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-gray-200 text-gray-500 transition hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed";

  return (
    <div className="space-y-4">
      {otomotoUrl && (
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="mb-2 text-sm text-gray-600">
            To ogłoszenie ma podpięty link OtoMoto - możesz zaimportować stamtąd zdjęcia zamiast (albo obok) wgrywać je ręcznie.
          </p>
          <button
            type="button"
            onClick={handleImportOtomotoPhotos}
            disabled={importingPhotos}
            className="rounded-md px-4 py-2 text-sm font-medium text-white disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            style={{ backgroundColor: "#F0A500" }}
          >
            {importingPhotos ? "Importowanie zdjęć..." : "Importuj zdjęcia z OtoMoto"}
          </button>
          {importPhotosMessage && <p className="mt-2 text-sm" style={{ color: "#1B2A4A" }}>{importPhotosMessage}</p>}
        </div>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className="rounded-lg border-2 border-dashed p-6 text-center"
        style={{
          borderColor: dragOver ? "#F0A500" : "#e8eaed",
          backgroundColor: dragOver ? "#fffbea" : "white",
        }}
      >
        <p className="mb-2 text-sm text-gray-600">
          Przeciągnij zdjęcia tutaj lub wybierz plik
        </p>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          disabled={uploading}
          className="text-sm"
        />
        {uploading && (
          <p className="mt-2 text-sm" style={{ color: "#F0A500" }}>
            Wysyłanie i kompresowanie zdjęć...
          </p>
        )}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {images.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm">
          <span className="text-gray-600">
            {selected.size > 0 ? `Zaznaczono: ${selected.size}` : "Kliknij zdjęcie, aby je zaznaczyć (Shift + klik: cały zakres). Przeciągnij zdjęcie, aby zmienić kolejność."}
          </span>
          <button
            type="button"
            onClick={() => {
              setSelected(selected.size === images.length ? new Set() : new Set(images.map((i) => i.id)));
            }}
            className="font-medium cursor-pointer hover:underline"
            style={{ color: "#1B2A4A" }}
          >
            {selected.size === images.length ? "Odznacz wszystkie" : "Zaznacz wszystkie"}
          </button>
          {selected.size > 0 && (
            <button
              type="button"
              onClick={handleBulkDelete}
              disabled={bulkDeleting}
              className="ml-auto rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              {bulkDeleting ? "Usuwanie..." : `Usuń zaznaczone (${selected.size})`}
            </button>
          )}
        </div>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-4 select-none sm:grid-cols-3 md:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              draggable
              onDragStart={(e) => {
                setDragIndex(index);
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", image.id); // wymagane przez Firefoksa
              }}
              onDragOver={(e) => {
                if (dragIndex === null) return;
                e.preventDefault();
                if (overIndex !== index) setOverIndex(index);
              }}
              onDrop={(e) => {
                if (dragIndex === null) return;
                e.preventDefault();
                handleReorder(dragIndex, index);
                setDragIndex(null);
                setOverIndex(null);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setOverIndex(null);
              }}
              className={
                "overflow-hidden rounded-lg border bg-white transition-opacity " +
                (dragIndex === index ? "opacity-40 " : "") +
                (dragIndex !== null && overIndex === index && dragIndex !== index
                  ? "border-[#1B2A4A] ring-2 ring-[#1B2A4A]"
                  : selected.has(image.id)
                    ? "border-[#F0A500] ring-2 ring-[#F0A500]"
                    : "border-gray-200")
              }
            >
              <div
                className="relative aspect-square cursor-pointer bg-gray-100"
                onMouseDown={(e) => {
                  if (e.shiftKey) e.preventDefault(); // bez podswietlania tekstu przy Shift + klik
                }}
                onClick={(e) => toggleSelect(index, e.shiftKey)}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                  className="object-cover"
                />
                <span
                  className={
                    "absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-md border-2 " +
                    (selected.has(image.id) ? "border-[#F0A500] bg-[#F0A500] text-white" : "border-white bg-black/30 text-transparent")
                  }
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                {selected.has(image.id) && <div className="absolute inset-0 bg-[#F0A500]/15" />}
                {image.is_cover && (
                  <span
                    className="absolute left-1 top-1 rounded px-2 py-0.5 text-xs font-medium text-white"
                    style={{ backgroundColor: "#F0A500" }}
                  >
                    Okładka
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-1 p-2">
                <button
                  type="button"
                  onClick={() => handleMove(index, -1)}
                  disabled={index === 0}
                  title="Przesuń w lewo"
                  className={arrowBtnClass}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => handleSetCover(image.id)}
                  disabled={image.is_cover}
                  title={image.is_cover ? "To jest okładka" : "Ustaw jako okładkę"}
                  className="flex-1 truncate rounded-md px-1 py-1 text-xs font-semibold transition hover:bg-gray-100 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed"
                  style={{ color: "#F0A500" }}
                >
                  Okładka
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 1)}
                  disabled={index === images.length - 1}
                  title="Przesuń w prawo"
                  className={arrowBtnClass}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(image)}
                title="Usuń zdjęcie"
                className="w-full border-t border-gray-100 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-600 hover:text-white cursor-pointer"
              >
                Usuń
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

