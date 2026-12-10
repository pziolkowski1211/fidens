"use server"
import { extractOtomotoImageUrls } from "@/lib/otomoto/scraper"
import { createClient } from "@/lib/supabase/server"
import sharp from "sharp"
import { isValidOtomotoUrl } from "@/lib/otomoto/validate-url"

// Mitygacja GHSA-f88m-g3jw-g9cj (podatnosci libvips w sharp <0.35.0): blokujemy dekodery
// formatow ktorych i tak nie uzywamy (GIF/TIFF/VIPS), zeby nie musiec migrowac na sharp 0.35.x,
// ktory ma potwierdzony blad ERR_DLOPEN_FAILED na Vercel/Turbopack (patrz PROJEKT.md)
sharp.block({ operation: ["VipsForeignLoadNsgif", "VipsForeignLoadTiff", "VipsForeignLoadVips"] })

export type ImportOtomotoPhotosResult =
  | { success: true; imported: number; failed: number }
  | { success: false; error: string }

// Procent wysokosci przycinany od dolu zdjecia, zeby usunac pasek z napisem "otomoto"
const OTOMOTO_WATERMARK_CROP_RATIO = 0.06

export async function importOtomotoPhotos(
  listingId: string,
  slug: string,
  otomotoUrl: string
): Promise<ImportOtomotoPhotosResult> {
  // Tylko dla zalogowanego admina (server action jest publicznym endpointem POST)
  const authClient = await createClient()
  const {
    data: { user },
  } = await authClient.auth.getUser()
  if (!user) return { success: false, error: "Brak uprawnien" }

  if (!otomotoUrl || !isValidOtomotoUrl(otomotoUrl)) {
    return { success: false, error: "Brak poprawnego linku OtoMoto dla tego ogloszenia" }
  }
  let html: string
  try {
    const res = await fetch(otomotoUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "pl-PL,pl;q=0.9",
      },
    })
    if (!res.ok) {
      return { success: false, error: `OtoMoto zwrocilo blad HTTP ${res.status}` }
    }
    html = await res.text()
  } catch {
    return { success: false, error: "Nie udalo sie pobrac strony OtoMoto" }
  }
  const imageUrls = extractOtomotoImageUrls(html)
  if (imageUrls.length === 0) {
    return { success: false, error: "Nie znaleziono zdjec na stronie OtoMoto" }
  }
  const supabase = await createClient()
  const { data: existingImages } = await supabase
    .from("listing_images")
    .select("position")
    .eq("listing_id", listingId)
    .order("position", { ascending: false })
    .limit(1)
  let nextPosition = existingImages && existingImages.length > 0 ? existingImages[0].position + 1 : 0
  const isFirstUpload = nextPosition === 0
  let imported = 0
  let failed = 0
  for (let i = 0; i < imageUrls.length; i++) {
    try {
      if (!/^https:\/\//i.test(imageUrls[i])) {
        failed++
        continue
      }
      const imgRes = await fetch(imageUrls[i])
      if (!imgRes.ok) {
        failed++
        continue
      }
      const arrayBuffer = await imgRes.arrayBuffer()
      const inputBuffer = Buffer.from(arrayBuffer)

      let uploadBuffer: Buffer = inputBuffer
      try {
        const image = sharp(inputBuffer)
        const metadata = await image.metadata()
        const width = metadata.width ?? 0
        const height = metadata.height ?? 0
        if (width > 0 && height > 0) {
          const cropHeight = Math.round(height * (1 - OTOMOTO_WATERMARK_CROP_RATIO))
          uploadBuffer = await image
            .extract({ left: 0, top: 0, width, height: cropHeight })
            .jpeg()
            .toBuffer()
        }
      } catch {
        uploadBuffer = inputBuffer
      }

      const path = `${slug}/otomoto-${Date.now()}-${i}.jpg`
      const { error: uploadError } = await supabase.storage
        .from("listing-images")
        .upload(path, uploadBuffer, { contentType: "image/jpeg" })
      if (uploadError) {
        failed++
        continue
      }
      const { data: publicUrlData } = supabase.storage.from("listing-images").getPublicUrl(path)
      const { error: insertError } = await supabase.from("listing_images").insert({
        listing_id: listingId,
        storage_path: path,
        url: publicUrlData.publicUrl,
        position: nextPosition,
        is_cover: isFirstUpload && i === 0,
      })
      if (insertError) {
        failed++
        continue
      }
      nextPosition++
      imported++
    } catch {
      failed++
    }
  }
  if (imported === 0) {
    return { success: false, error: "Nie udalo sie zaimportowac zadnego zdjecia" }
  }
  return { success: true, imported, failed }
}