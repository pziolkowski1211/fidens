import { test, expect } from "@playwright/test"

test.describe("Strona glowna - hero", () => {
  test("naglowek i wyszukiwarka bez zakladek", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Leasing samochod/)
    await expect(page.getByLabel("Marka", { exact: true })).toBeVisible()
    await expect(page.getByRole("tablist")).toHaveCount(0)
    const search = page.getByRole("link", { name: /Poka. oferty/ })
    await expect(search).toHaveAttribute("href", /\/ogloszenia\/osobowe-i-dostawcze/)
    await expect(page.getByRole("link", { name: /Ci.*wszystkie og.oszenia/ })).toHaveAttribute("href", "/ogloszenia")
  })

  test("suwak wplaty wlasnej zmienia link wyszukiwania", async ({ page }) => {
    await page.goto("/")
    const slider = page.getByLabel(/Wp.ata w.asna/)
    await slider.focus()
    await page.keyboard.press("ArrowRight")
    await expect(page.getByRole("link", { name: /Poka. oferty/ })).toHaveAttribute("href", /wplata=5000/)
  })

  test("przelaczanie slajdow kropkami", async ({ page }) => {
    await page.goto("/")
    const dot = page.getByRole("button", { name: /Slajd 2/ })
    await dot.click()
    await expect(dot).toHaveAttribute("aria-current", "true")
  })

  test("lista ogloszen z limitem raty i wplata", async ({ page }) => {
    await page.goto("/ogloszenia/osobowe-i-dostawcze?rata_max=1")
    await expect(page.getByText(/Maksymalna rata/)).toBeVisible()
    await expect(page.getByText(/Brak ofert/).first()).toBeVisible()
    await page.goto("/ogloszenia/osobowe-i-dostawcze?wplata=50000")
    await expect(page.getByText(/Wp.ata w.asna/).first()).toBeVisible()
  })

  test("kafelki kategorii pod hero", async ({ page }) => {
    await page.goto("/")
    const strip = page.getByRole("region", { name: "Kategorie ofert" })
    await expect(strip.getByRole("link", { name: /Transport ci/ })).toHaveAttribute("href", "/ogloszenia/transport-ciezki")
    await expect(strip.getByRole("link", { name: /Domy i pawilony/ })).toHaveAttribute("href", "/pawilony")
    await expect(strip.getByRole("link").filter({ hasNotText: /Wszystkie/ })).toHaveCount(5)
  })

  test("hero ma stale przycisk zapytania o finansowanie, a pod hero sa trzy drogi do finansowania", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("link", { name: "Zapytaj o finansowanie" }).first()).toHaveAttribute("href", "/kontakt")
    const ways = page.getByRole("region", { name: "Trzy drogi do finansowania" })
    await expect(ways.getByRole("link")).toHaveCount(3)
    await expect(page.getByRole("heading", { name: "Dostępne od ręki", exact: true })).toBeVisible()
  })

  test("sekcja FAQ rozwija odpowiedz i prowadzi do /pomoc", async ({ page }) => {
    await page.goto("/")
    const faq = page.getByRole("region", { name: /Najcz.stsze pytania/ })
    await expect(faq.locator("details")).toHaveCount(6)
    await faq.getByText(/Czy rata podana w og.oszeniu jest ostateczna/).click()
    await expect(faq.getByText(/orientacyjny/)).toBeVisible()
    await expect(faq.getByRole("link", { name: /Zobacz wszystkie pytania/ })).toHaveAttribute("href", "/pomoc")
  })
})
