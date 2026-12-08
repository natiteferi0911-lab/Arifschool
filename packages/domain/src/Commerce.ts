/**
 * Commerce: platform settings, promo codes and affiliate commission.
 */
import { Schema } from "effect"
import type { Item } from "./Catalog.ts"

/** Admin-editable platform settings. Rates are percentages, prices in ETB. */
export const PlatformConfig = Schema.Struct({
  affMax: Schema.Number,
  aiFree: Schema.Number,
  aiPro: Schema.Number,
  freeLimit: Schema.Number,
  freeRate: Schema.Number,
  proRate: Schema.Number,
  proPrice: Schema.Number,
  minETB: Schema.Number,
  minUSD: Schema.Number,
  affDays: Schema.Number,
  rate: Schema.Number,
})
export type PlatformConfig = typeof PlatformConfig.Type

export const seedConfig: PlatformConfig = {
  affMax: 30,
  aiFree: 20,
  aiPro: 100,
  freeLimit: 3,
  freeRate: 20,
  proRate: 10,
  proPrice: 3000,
  minETB: 100,
  minUSD: 10,
  affDays: 30,
  rate: 150,
}

/** A promo code. `cid` 0 means every item of the school; `inst` "*" means a platform code. */
export const PromoCode = Schema.Struct({
  code: Schema.String,
  pct: Schema.Number,
  used: Schema.Number,
  max: Schema.Number,
  end: Schema.String,
  cid: Schema.Number,
  inst: Schema.String,
  cat: Schema.optionalKey(Schema.String),
  off: Schema.optionalKey(Schema.Boolean),
})
export type PromoCode = typeof PromoCode.Type

export const seedPromos: ReadonlyArray<PromoCode> = [
  {
    code: "NEWYEAR20",
    pct: 20,
    used: 14,
    max: 100,
    end: "2027-01-31",
    cid: 0,
    inst: "Creative Academy",
  },
  {
    code: "EDIT30",
    pct: 30,
    used: 50,
    max: 50,
    end: "2027-03-01",
    cid: 1,
    inst: "Creative Academy",
  },
]

export type PromoState = "Active" | "Expired" | "Used up" | "Disabled"

/** Same rule as the prototype: disabled, then expired (end of day), then used up. */
export const promoState = (p: PromoCode, now: Date = new Date()): PromoState =>
  p.off ? "Disabled" : new Date(p.end + "T23:59:59") < now ? "Expired" : p.max && p.used >= p.max ? "Used up" : "Active"

/** Whether a code can be used on an item. */
export const promoFits = (p: PromoCode, item: Pick<Item, "id" | "inst" | "cat">): boolean =>
  p.off ? false : p.cid ? item.id === p.cid : p.inst === "*" ? !p.cat || item.cat === p.cat : item.inst === p.inst

/** Price after a promo code, rounded to whole birr. */
export const discountedPrice = (price: number, p: PromoCode): number => Math.round((price * (100 - p.pct)) / 100)

/** Affiliate commission % set by the instructor for each item. Items not listed use 10%. */
export const seedAffiliate: Readonly<Record<number, number>> = {
  "1": 15,
  "2": 15,
  "3": 20,
  "4": 0,
  "9": 10,
}

export const DEFAULT_AFFILIATE_PERCENT = 10

export const affiliatePercent = (table: Readonly<Record<number, number>>, id: number): number =>
  id in table ? (table[id] ?? DEFAULT_AFFILIATE_PERCENT) : DEFAULT_AFFILIATE_PERCENT

/** What a sharer earns from one sale, in birr. */
export const affiliateEarning = (price: number, percent: number): number => Math.round((price * percent) / 100)
