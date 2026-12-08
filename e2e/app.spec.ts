import { expect, test } from "@playwright/test"

const viewAs = (page: import("@playwright/test").Page, role: string) => page.locator("#viewAs").selectOption(role)

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("home shows the course headline and results", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Learn skills that pay you" })).toBeVisible()
  await expect(page.getByRole("link", { name: "teach your own" })).toBeVisible()
  await expect(page.getByText("8 results")).toBeVisible()
})

test("products tab switches the headline", async ({ page }) => {
  await page.getByRole("tab", { name: "Digital products" }).click()
  await expect(page.getByRole("heading", { name: "Find digital products" })).toBeVisible()
  await expect(page.getByRole("link", { name: "share your own" })).toBeVisible()
})

test("a course page opens", async ({ page }) => {
  await page
    .getByRole("link", { name: /Video Editing Masterclass/ })
    .first()
    .click()
  await expect(page).toHaveURL(/#course-1/)
  await expect(page.locator("[data-view].show").getByText("Video Editing Masterclass").first()).toBeVisible()
})

test("Amharic interface", async ({ page }) => {
  await page.locator("#lang").selectOption("am")
  await expect(page.locator("#dTitle")).not.toHaveText("Learn skills that pay you")
  await page.locator("#lang").selectOption("en")
  await expect(page.locator("#dTitle")).toHaveText("Learn skills that pay you")
})

test("staff see the admin dashboard", async ({ page }) => {
  await viewAs(page, "admin")
  await expect(page).toHaveURL(/#admin/)
  await expect(page.getByText("ID verification").first()).toBeVisible()
})

test("students get My communities in the profile menu", async ({ page }) => {
  await viewAs(page, "student")
  await expect(page.locator("#pmCom")).toBeAttached()
})

test("voice commands navigate", async ({ page }) => {
  await page.evaluate(() => (window as unknown as { vaRun: (s: string) => void }).vaRun("open products"))
  await expect(page.getByRole("heading", { name: "Find digital products" })).toBeVisible()
})
