"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"

// Zeruje licznik "W ofercie": ustawia date ostatniego potwierdzenia dostepnosci na teraz.
// Dziala tylko dla zalogowanego admina.
export async function confirmListing(formData: FormData): Promise<void> {
  const id = formData.get("id")
  if (typeof id !== "string" || !id) return

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return

  await supabase.from("listings").update({ last_confirmed_at: new Date().toISOString() }).eq("id", id)
  revalidatePath("/admin/ogloszenia")
}
