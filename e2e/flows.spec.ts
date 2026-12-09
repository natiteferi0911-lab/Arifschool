import { expect, test, type Page } from "@playwright/test"

const viewAs = (page: Page, role: string) => page.locator("#viewAs").selectOption(role)
const go = (page: Page, hash: string) => page.evaluate((h) => (location.hash = h), hash)

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("instructor withdraws with password and SMS code; admin pays it", async ({ page }) => {
  await viewAs(page, "instructor")
  await go(page, "#instructor-earnings")
  await expect(page.locator(".wcard").first()).toContainText("ARIF PAY")
  await expect(page.locator(".wcard").first()).toContainText("7,400")
  await page.locator(".wm", { hasText: "Telebirr" }).click()
  await page.locator("#wa").fill("50")
  await page.locator("#wgo").click()
  await expect(page.locator("#werr")).toContainText("at least 100 ETB")
  await page.locator("#wa").fill("1000")
  await page.locator("#wph").fill("251911223344")
  await page.locator("#wpw").fill("wrong")
  await page.locator("#wgo").click()
  await expect(page.locator("#werr")).toContainText("Wrong password")
  await page.locator("#wpw").fill("Arif1234")
  await page.locator("#wgo").click()
  await page.locator("#otp").fill("111111")
  await page.locator("#ogo").click()
  await expect(page.locator("#oerr")).toContainText("Wrong code")
  await page.locator("#otp").fill("123456")
  await page.locator("#ogo").click()
  await expect(page.getByRole("heading", { name: "Withdrawal requested" })).toBeVisible()
  await page.locator("#mbox [data-x]").last().click()
  await expect(page.locator(".wcard").first()).toContainText("6,400")

  await viewAs(page, "admin")
  await go(page, "#admin-withdrawals")
  const row = page.locator("#admMain tr", { hasText: "Telebirr 2519•••344" })
  await row.locator("[data-wp]").click()
  await expect(page.locator("#toast")).toContainText("Marked as paid")

  await viewAs(page, "instructor")
  await go(page, "#instructor-earnings")
  await expect(page.locator("#insSec .lv").first()).toContainText("Withdrawal to Telebirr · paid")
})

test("student cannot withdraw before the ID is verified", async ({ page }) => {
  await viewAs(page, "student")
  await go(page, "#student-earnings")
  await expect(page.locator(".wid")).toContainText("Verify your ID to withdraw")
  await page.locator("#wgo").click()
  await expect(page.getByRole("heading", { name: "Verify your identity" })).toBeVisible()
})

test("quiz score shows in the Grades tab", async ({ page }) => {
  await viewAs(page, "student")
  await go(page, "#learn-1-22")
  const n = Number(await page.locator("#qgo").getAttribute("data-n"))
  for (let i = 0; i < n; i++) await page.locator(`[name=q${i}][data-ok="1"]`).check()
  await page.locator("#qgo").click()
  await page.locator('[data-lt="gr"]').first().click()
  await expect(page.locator("#ltb")).toContainText("Current grade")
  await expect(page.locator("#ltb tr", { hasText: "Final quiz" })).toContainText("100%")
})

test("forms mark required and optional fields", async ({ page }) => {
  await viewAs(page, "instructor")
  await go(page, "#instructor-new")
  await page.locator("#insSec").getByText(/^Video course/).first().click()
  await expect(page.locator('label[for="b-t"] .rq')).toBeVisible()
  await expect(page.locator('label[for="b-sub"] .opt')).toHaveText("(optional)")
})

test("titles refuse links", async ({ page }) => {
  await viewAs(page, "instructor")
  await go(page, "#instructor-new")
  await page.locator("#insSec").getByText(/^Video course/).first().click()
  await page.locator("#b-t").fill("see www.example.com")
  await expect(page.locator(".nlerr")).toContainText("Links are not allowed")
})
