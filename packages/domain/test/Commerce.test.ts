import { describe, expect, it } from "@effect/vitest"
import { Effect, Schema } from "effect"
import { seedItems } from "../src/Catalog.ts"
import {
  affiliateEarning,
  affiliatePercent,
  discountedPrice,
  PromoCode,
  promoFits,
  promoState,
  seedAffiliate,
  seedPromos,
} from "../src/Commerce.ts"

const item = (id: number) => {
  const found = seedItems.find((c) => c.id === id)
  if (!found) throw new Error(`no item ${id}`)
  return found
}
const code = (over: Partial<PromoCode> = {}): PromoCode => ({
  code: "TEST",
  pct: 20,
  used: 0,
  max: 10,
  end: "2027-01-31",
  cid: 0,
  inst: "Creative Academy",
  ...over,
})

describe("promo codes", () => {
  const now = new Date("2026-12-08T12:00:00")

  it("is active, expired, used up or disabled in the same order as the prototype", () => {
    expect(promoState(code(), now)).toBe("Active")
    expect(promoState(code({ end: "2026-12-07" }), now)).toBe("Expired")
    expect(promoState(code({ end: "2026-12-08" }), now)).toBe("Active")
    expect(promoState(code({ used: 10 }), now)).toBe("Used up")
    expect(promoState(code({ max: 0, used: 999 }), now)).toBe("Active")
    expect(promoState(code({ off: true, used: 10 }), now)).toBe("Disabled")
  })

  it("matches the seed codes", () => {
    expect(seedPromos.map((p) => promoState(p, now))).toEqual(["Active", "Used up"])
  })

  it("fits only the right items", () => {
    expect(promoFits(code(), item(1))).toBe(true)
    expect(promoFits(code(), item(4))).toBe(false)
    expect(promoFits(code({ cid: 1 }), item(2))).toBe(false)
    expect(promoFits(code({ inst: "*" }), item(4))).toBe(true)
    expect(promoFits(code({ inst: "*", cat: "Business" }), item(4))).toBe(false)
    expect(promoFits(code({ inst: "*", cat: "Business" }), item(5))).toBe(true)
    expect(promoFits(code({ off: true }), item(1))).toBe(false)
  })

  it("rounds discounted prices to whole birr", () => {
    expect(discountedPrice(1200, code({ pct: 20 }))).toBe(960)
    expect(discountedPrice(450, code({ pct: 15 }))).toBe(383)
  })

  it.effect("decodes promo codes with Effect Schema", () =>
    Effect.gen(function* () {
      const decoded = yield* Schema.decodeUnknownEffect(Schema.Array(PromoCode))(seedPromos)
      expect(decoded).toHaveLength(2)
    }),
  )
})

describe("affiliate commission", () => {
  it("uses the instructor's % and allows 0%", () => {
    expect(affiliatePercent(seedAffiliate, 1)).toBe(15)
    expect(affiliatePercent(seedAffiliate, 4)).toBe(0)
    expect(affiliatePercent(seedAffiliate, 7)).toBe(10)
  })
  it("pays a share of the sale", () => {
    expect(affiliateEarning(1200, 15)).toBe(180)
    expect(affiliateEarning(450, 10)).toBe(45)
  })
})
