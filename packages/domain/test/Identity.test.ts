import { describe, expect, it } from "@effect/vitest"
import { canOpen, canWithdraw, checkDemoLogin, DEMO_PASSWORD, staffRoles } from "../src/Identity.ts"
import { detectPlatform } from "../src/Studio.ts"
import { captionLines } from "../src/Learning.ts"

describe("identity", () => {
  it("logs in demo accounts only with the demo password", () => {
    expect(checkDemoLogin("admin@arifschool.demo", DEMO_PASSWORD)).toBe("admin")
    expect(checkDemoLogin(" Student@ArifSchool.demo ", DEMO_PASSWORD)).toBe("student")
    expect(checkDemoLogin("admin@arifschool.demo", "wrong")).toBeUndefined()
  })
  it("limits moderators to their pages", () => {
    expect(canOpen(staffRoles.Moderator, "approvals")).toBe(true)
    expect(canOpen(staffRoles.Moderator, "finance")).toBe(false)
    expect(staffRoles["Super Admin"]).toHaveLength(17)
  })
  it("needs a verified ID to withdraw", () => {
    expect(canWithdraw("verified")).toBe(true)
    expect(canWithdraw("pending")).toBe(false)
    expect(canWithdraw(undefined)).toBe(false)
  })
})

describe("studio and learning", () => {
  it("detects link platforms per group", () => {
    expect(detectPlatform("https://youtu.be/abc", "video")).toBe("yt")
    expect(detectPlatform("https://docs.google.com/spreadsheets/d/1", "res")).toBe("gs")
    expect(detectPlatform("https://figma.com/file/1", "video")).toBeUndefined()
    expect(detectPlatform("not a link", "file")).toBeUndefined()
  })
  it("spreads English captions across the lesson", () => {
    const lines = captionLines({ t: "Cutting", m: 7 })
    expect(lines).toHaveLength(7)
    expect(lines[0]).toEqual(["0:00", "Welcome back. In this lesson: Cutting."])
    expect(lines[6]?.[0]).toBe("6:00")
  })
})
