/**
 * The Arif School HTTP API, shared by the server and typed clients.
 */
import { Schema } from "effect"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, OpenApi } from "effect/http-api"
import { Item } from "./Catalog.ts"
import { PlatformConfig, PromoCode } from "./Commerce.ts"
import { Account, DemoKind } from "./Identity.ts"

export class ItemNotFound extends Schema.TaggedError<ItemNotFound>()(
  "ItemNotFound",
  { id: Schema.Number },
  { httpApiStatus: 404 },
) {}

export class PromoNotValid extends Schema.TaggedError<PromoNotValid>()(
  "PromoNotValid",
  { reason: Schema.String },
  { httpApiStatus: 422 },
) {}

export class LoginFailed extends Schema.TaggedError<LoginFailed>()("LoginFailed", {}, { httpApiStatus: 401 }) {}

const ItemIdParam = { id: Schema.NumberFromString }

export class CatalogApi extends HttpApiGroup.make("catalog")
  .add(
    HttpApiEndpoint.get("list", "/items", {
      query: {
        type: Schema.optional(Schema.Literals(["course", "product"])),
        cat: Schema.optional(Schema.String),
        q: Schema.optional(Schema.String),
      },
      success: Schema.Array(Item),
    }),
    HttpApiEndpoint.get("get", "/items/:id", { params: ItemIdParam, success: Item, error: ItemNotFound }),
  )
  .prefix("/catalog") {}

export const PromoCheck = Schema.Struct({ code: Schema.String, pct: Schema.Number, price: Schema.Number })

export class CommerceApi extends HttpApiGroup.make("commerce")
  .add(
    HttpApiEndpoint.get("config", "/config", { success: PlatformConfig }),
    HttpApiEndpoint.get("promos", "/promos", { success: Schema.Array(PromoCode) }),
    HttpApiEndpoint.post("checkPromo", "/promos/check", {
      payload: Schema.Struct({ code: Schema.String, itemId: Schema.Number }),
      success: PromoCheck,
      error: [PromoNotValid, ItemNotFound],
    }),
  )
  .prefix("/commerce") {}

export class IdentityApi extends HttpApiGroup.make("identity")
  .add(
    HttpApiEndpoint.post("login", "/login", {
      payload: Schema.Struct({ email: Schema.String, password: Schema.String }),
      success: Schema.Struct({ kind: DemoKind, account: Account }),
      error: LoginFailed,
    }),
  )
  .prefix("/identity") {}

export class AdminApi extends HttpApiGroup.make("admin")
  .add(
    HttpApiEndpoint.post("feature", "/items/:id/feature", { params: ItemIdParam, success: Item, error: ItemNotFound }),
    HttpApiEndpoint.post("hide", "/items/:id/hide", { params: ItemIdParam, success: Item, error: ItemNotFound }),
  )
  .prefix("/admin") {}

export class SystemApi extends HttpApiGroup.make("system", { topLevel: true }).add(
  HttpApiEndpoint.get("health", "/health", { success: HttpApiSchema.NoContent }),
) {}

export class Api extends HttpApi.make("arif-school")
  .add(CatalogApi)
  .add(CommerceApi)
  .add(IdentityApi)
  .add(AdminApi)
  .add(SystemApi)
  .annotateMerge(OpenApi.annotations({ title: "Arif School API" })) {}
