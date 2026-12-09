import { test, expect } from "@playwright/test"

test.describe("Zapis na powiadomienia o ofertach", () => {
  test("formularz w stopce, zgoda domyslnie niezaznaczona", async ({ page }) => {
    await page.goto("/")
    const footer = page.locator("footer")
    await expect(footer.getByRole("heading", { name: /Nowe oferty i promocje/ })).toBeVisible()
    await expect(footer.getByRole("textbox", { name: "Adres e-mail" })).toBeVisible()
    await expect(footer.getByRole("checkbox")).not.toBeChecked()
    await expect(footer.getByRole("link", { name: "Polityka prywatności" }).first()).toBeVisible()
  })

  test("bez zaznaczonej zgody zapis jest odrzucony", async ({ page }) => {
    await page.goto("/")
    const footer = page.locator("footer")
    await footer.getByRole("textbox", { name: "Adres e-mail" }).fill("test-bez-zgody@example.com")
    await footer.getByRole("button", { name: /Chcę być na bieżąco/ }).click()
    await expect(footer.getByRole("alert")).toContainText(/Zaznacz zgod/)
  })

  test("panel zapisow wymaga logowania", async ({ page }) => {
    await page.goto("/admin/zapisy")
    await expect(page).toHaveURL(/\/admin\/login/)
  })
})
