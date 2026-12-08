import { Catalog, Commerce, Identity } from "@arif/domain"
import { Api, ItemNotFound, LoginFailed, PromoNotValid } from "@arif/domain/Api"
import { Effect, Layer, Ref } from "effect"
import { HttpApiBuilder } from "effect/http-api"
import { Store } from "./Store.ts"

const findItem = Effect.fn("findItem")(function* (id: number) {
  const store = yield* Store
  const { items } = yield* Ref.get(store)
  const item = items.find((c) => c.id === id)
  if (!item) return yield* new ItemNotFound({ id })
  return item
})

const updateItem = Effect.fn("updateItem")(function* (id: number, f: (item: Catalog.Item) => Catalog.Item) {
  const store = yield* Store
  const item = f(yield* findItem(id))
  yield* Ref.update(store, (s) => ({ ...s, items: s.items.map((c) => (c.id === id ? item : c)) }))
  return item
})

const CatalogHandlers = HttpApiBuilder.group(
  Api,
  "catalog",
  Effect.fn(function* (handlers) {
    const store = yield* Store
    return handlers
      .handle("list", ({ query }) =>
        Ref.get(store).pipe(
          Effect.map(({ items }) => {
            const q = (query.q ?? "").toLowerCase()
            return Catalog.discoverOrder(items).filter(
              (c) =>
                (!query.type || c.type === query.type) &&
                (!query.cat || query.cat === "All" || c.cat === query.cat) &&
                (!q || `${c.t} ${c.inst} ${c.cat}`.toLowerCase().includes(q)),
            )
          }),
        ),
      )
      .handle("get", ({ params }) => findItem(params.id).pipe(Effect.provideService(Store, store)))
  }),
)

const CommerceHandlers = HttpApiBuilder.group(
  Api,
  "commerce",
  Effect.fn(function* (handlers) {
    const store = yield* Store
    return handlers
      .handle("config", () => Ref.get(store).pipe(Effect.map((s) => s.config)))
      .handle("promos", () => Ref.get(store).pipe(Effect.map((s) => s.promos)))
      .handle("checkPromo", ({ payload }) =>
        Effect.gen(function* () {
          const item = yield* findItem(payload.itemId)
          const { promos } = yield* Ref.get(store)
          const promo = promos.find((p) => p.code === payload.code.trim().toUpperCase())
          if (!promo) return yield* new PromoNotValid({ reason: "This code does not exist" })
          if (!Commerce.promoFits(promo, item))
            return yield* new PromoNotValid({ reason: "This code does not work on this item" })
          const state = Commerce.promoState(promo)
          if (state !== "Active") return yield* new PromoNotValid({ reason: `This code is ${state.toLowerCase()}` })
          return { code: promo.code, pct: promo.pct, price: Commerce.discountedPrice(item.price, promo) }
        }).pipe(Effect.provideService(Store, store)),
      )
  }),
)

const IdentityHandlers = HttpApiBuilder.group(Api, "identity", (handlers) =>
  Effect.succeed(
    handlers.handle("login", ({ payload }) => {
      const kind = Identity.checkDemoLogin(payload.email, payload.password)
      return kind ? Effect.succeed({ kind, account: Identity.demoAccounts[kind] }) : Effect.fail(new LoginFailed())
    }),
  ),
)

const AdminHandlers = HttpApiBuilder.group(
  Api,
  "admin",
  Effect.fn(function* (handlers) {
    const store = yield* Store
    return handlers
      .handle("feature", ({ params }) =>
        updateItem(params.id, (c) => ({ ...c, feat: !c.feat })).pipe(Effect.provideService(Store, store)),
      )
      .handle("hide", ({ params }) =>
        updateItem(params.id, (c) => ({ ...c, hidden: !c.hidden })).pipe(Effect.provideService(Store, store)),
      )
  }),
)

const SystemHandlers = HttpApiBuilder.group(Api, "system", (handlers) =>
  Effect.succeed(handlers.handle("health", () => Effect.void)),
)

export const ApiLive = HttpApiBuilder.layer(Api, { openapiPath: "/openapi.json" }).pipe(
  Layer.provide([CatalogHandlers, CommerceHandlers, IdentityHandlers, AdminHandlers, SystemHandlers]),
  Layer.provide(Store.layer),
)
