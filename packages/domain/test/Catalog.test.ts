import { describe, expect, it } from "@effect/vitest"
import { Effect, Schema } from "effect"
import { descriptions, discoverOrder, Item, productFiles, seedItems } from "../src/Catalog.ts"

describe("catalog", () => {
  it.effect("every seed item is valid", () =>
    Effect.gen(function* () {
      const items = yield* Schema.decodeUnknownEffect(Schema.Array(Item))(seedItems)
      expect(items).toHaveLength(12)
      expect(items.filter((c) => c.type === "course")).toHaveLength(8)
    }),
  )
  it("has a description for every item and files for every product", () => {
    for (const c of seedItems) expect(descriptions[c.id]).toBeTruthy()
    for (const c of seedItems.filter((x) => x.type === "product")) expect(productFiles[c.id]?.length).toBeGreaterThan(0)
  })
  it("shows featured items first and hides hidden ones", () => {
    const list = seedItems.map((c) => (c.id === 4 ? { ...c, feat: true } : c.id === 2 ? { ...c, hidden: true } : c))
    const out = discoverOrder(list)
    expect(out[0]?.id).toBe(4)
    expect(out.some((c) => c.id === 2)).toBe(false)
    expect(out.map((c) => c.id).slice(1, 4)).toEqual([1, 3, 5])
  })
})
