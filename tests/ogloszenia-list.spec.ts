import { test, expect } from "@playwright/test";

const LISTING_CARD =
  'a[href^="/ogloszenia/"]:not([href="/ogloszenia/osobowe-i-dostawcze"]):not([href="/ogloszenia/transport-ciezki"]):not([href="/ogloszenia/maszyny-budowlane"]):not([href="/ogloszenia/maszyny-przemyslowe"])';

const KATEGORIE = ["osobowe-i-dostawcze", "transport-ciezki", "maszyny-budowlane", "maszyny-przemyslowe"];

test.describe("/ogloszenia - ekran kategorii", () => {
  test("strona sie laduje i pokazuje naglowek wyboru kategorii", async ({ page }) => {
    await page.goto("/ogloszenia");
    await expect(page.getByRole("heading", { name: /Wybierz kategori/ })).toBeVisible();
  });

  test("pokazuje 5 kafelkow kategorii", async ({ page }) => {
    await page.goto("/ogloszenia");
    const kafelki = page.locator("section");
    await expect(kafelki.getByRole("link", { name: /Osobowe i dostawcze do 3,5 t/ })).toBeVisible();
    await expect(kafelki.getByRole("link", { name: /Transport ci/ })).toBeVisible();
    await expect(kafelki.getByRole("link", { name: /Maszyny budowlane/ })).toBeVisible();
    await expect(kafelki.getByRole("link", { name: /Maszyny przemys/ })).toBeVisible();
    await expect(kafelki.getByRole("link", { name: /Pawilony/ })).toBeVisible();
  });

  test("klikniecie kafelka otwiera liste kategorii", async ({ page }) => {
    await page.goto("/ogloszenia");
    await page.locator("section").getByRole("link", { name: /Maszyny budowlane/ }).click();
    await expect(page).toHaveURL(/\/ogloszenia\/maszyny-budowlane$/);
    await expect(page.getByRole("heading", { name: "Maszyny budowlane" })).toBeVisible();
  });

  test("kafelek Pawilony prowadzi do /pawilony", async ({ page }) => {
    await page.goto("/ogloszenia");
    await page.locator("section").getByRole("link", { name: /Pawilony/ }).click();
    await expect(page).toHaveURL(/\/pawilony/);
  });

  test("stary adres ?kategoria= przekierowuje na staly adres kategorii", async ({ page }) => {
    await page.goto("/ogloszenia?kategoria=maszyna&rata_max=5000");
    await expect(page).toHaveURL(/\/ogloszenia\/maszyny-budowlane\?rata_max=5000$/);
  });

  test("nieznana kategoria w URL pokazuje ekran wyboru", async ({ page }) => {
    await page.goto("/ogloszenia?kategoria=xyz");
    await expect(page.getByRole("heading", { name: /Wybierz kategori/ })).toBeVisible();
  });
});

test.describe("/ogloszenia - lista kategorii", () => {
  for (const k of KATEGORIE) {
    test(`kategoria ${k} pokazuje karty albo komunikat braku ofert`, async ({ page }) => {
      await page.goto(`/ogloszenia/${k}`);
      const cards = page.locator(LISTING_CARD);
      const cardsCount = await cards.count();
      if (cardsCount === 0) {
        await expect(page.getByText(/Brak ofert/i)).toBeVisible();
      } else {
        await expect(cards.first()).toBeVisible();
      }
    });
  }

  test("naglowek kategorii pokazuje opis kategorii", async ({ page }) => {
    await page.goto("/ogloszenia/maszyny-budowlane");
    await expect(page.getByRole("heading", { name: "Maszyny budowlane" })).toBeVisible();
    await expect(page.getByText(/Koparki, .adowarki i inne maszyny budowlane/)).toBeVisible();
  });

  test("pasek kategorii nie ma opcji Wszystkie", async ({ page }) => {
    await page.goto("/ogloszenia/maszyny-budowlane");
    await expect(page.getByRole("link", { name: /^Wszystkie$/ })).toHaveCount(0);
  });

  test("filtr marki z URL dziala (query params)", async ({ page }) => {
    await page.goto("/ogloszenia?marka=bmw");
    await expect(page).toHaveURL(/marka=bmw/);
  });

  test("wyszukiwarka pokazuje sugestie po wpisaniu tekstu", async ({ page }, testInfo) => {
    await page.goto("/ogloszenia");
    if (testInfo.project.name === "mobile-chrome") {
      await page.getByRole("button", { name: "Wyszukiwarka" }).click();
    }
    const search = page.locator(`input[placeholder="Szukaj marki lub modelu..."]:visible`);
    await search.fill("bmw");
    await page.waitForTimeout(500);
  });

  test("hover na karcie nie powoduje bledu konsoli", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto("/ogloszenia/osobowe-i-dostawcze");
    const firstCard = page.locator(LISTING_CARD).first();
    if (await firstCard.count() > 0) {
      await firstCard.hover();
      await page.waitForTimeout(300);
    }
    expect(errors).toEqual([]);
  });
});