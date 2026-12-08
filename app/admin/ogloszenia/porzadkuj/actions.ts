"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { computeChange } from "./normalize"

// Zapisuje znormalizowane nazwy dla zaznaczonych ogloszen. Wartosci liczone sa na serwerze z danych w bazie
// (formularz przekazuje tylko id), tytuly ogloszen zostaja bez zmian.
export async function applyNormalization(formData: FormData): Promise<void> {
  const ids = formData.getAll("ids").filter((v): v is string => typeof v === "string" && v.length > 0)
  if (ids.length === 0) redirect("/admin/ogloszenia/porzadkuj?zapisano=0")

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/admin/ogloszenia/porzadkuj")

  const { data } = await supabase.from("listings").select("id, title, brand, model, variant").in("id", ids)
  let saved = 0
  for (const row of data ?? []) {
    const change = computeChange(row)
    if (!change) continue
    const { error } = await supabase
      .from("listings")
      .update({ brand: change.to.brand as string, model: change.to.model as string, variant: change.to.variant })
      .eq("id", change.id)
    if (!error) saved += 1
  }

  revalidatePath("/admin/ogloszenia")
  revalidatePath("/ogloszenia")
  revalidatePath("/")
  redirect("/admin/ogloszenia/porzadkuj?zapisano=" + saved)
}
