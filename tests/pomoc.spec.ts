import { test, expect } from "@playwright/test"

test.describe("Strona /pomoc", () => {
  test("naglowek, grupy tematyczne i akordeon", async ({ page }) => {
    await page.goto("/pomoc")
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Najcz.stsze pytania/)
    await expect(page.getByRole("navigation", { name: /Tematy pyta/ }).getByRole("link")).toHaveCount(6)
    await expect(page.locator("details")).toHaveCount(20)
    await page.getByText(/Co to jest wykup i op.ata ko.cowa/).click()
    await expect(page.getByText(/przedmiot przechodzi na w.asno/)).toBeVisible()
  })

  test("skrot tematu przewija do sekcji", async ({ page }) => {
    await page.goto("/pomoc")
    await page.getByRole("link", { name: "Pawilony i domy modułowe" }).click()
    await expect(page).toHaveURL(/#pawilony-i-domy-modulowe/)
  })
})
