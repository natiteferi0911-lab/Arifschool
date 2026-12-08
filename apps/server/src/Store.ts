/**
 * In-memory storage, seeded from the domain package. Swap this Layer for D1 later.
 */
import { Catalog, Commerce, Identity } from "@arif/domain"
import { Context, Effect, Layer, Ref } from "effect"

export interface StoreState {
  readonly items: ReadonlyArray<Catalog.Item>
  readonly promos: ReadonlyArray<Commerce.PromoCode>
  readonly config: Commerce.PlatformConfig
  readonly verifiedSchools: ReadonlyArray<string>
}

export class Store extends Context.Service<Store, Ref.Ref<StoreState>>()("arif/Store") {
  static readonly layer = Layer.effect(
    Store,
    Effect.suspend(() =>
      Ref.make<StoreState>({
        items: Catalog.seedItems,
        promos: Commerce.seedPromos,
        config: Commerce.seedConfig,
        verifiedSchools: Identity.seedVerifiedSchools,
      }),
    ),
  )
}
