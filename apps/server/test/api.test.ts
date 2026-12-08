import { describe, expect, it } from "@effect/vitest"
import { Layer } from "effect"
import { HttpRouter, HttpServer } from "effect/http"
import { ApiLive } from "../src/Handlers.ts"

const makeHandler = () => HttpRouter.toWebHandler(ApiLive.pipe(Layer.provide(HttpServer.layerServices)))
type Row = { id: number; feat?: boolean }
const read = async <T>(r: Response | Promise<Response>): Promise<T> => (await (await r).json()) as T
const json = (body: unknown) => ({
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
})

describe("Arif School API", () => {
  it("answers health checks", async () => {
    const { handler, dispose } = makeHandler()
    const res = await handler(new Request("http://x/health"))
    expect(res.status).toBe(204)
    await dispose()
  })

  it("lists and filters the catalog", async () => {
    const { handler, dispose } = makeHandler()
    const all = await read<Array<Row>>(handler(new Request("http://x/catalog/items")))
    expect(all).toHaveLength(12)
    const products = await read<Array<Row>>(handler(new Request("http://x/catalog/items?type=product")))
    expect(products).toHaveLength(4)
    const search = await read<Array<Row>>(handler(new Request("http://x/catalog/items?q=python")))
    expect(search.map((c) => c.id)).toEqual([7])
    expect((await handler(new Request("http://x/catalog/items/99"))).status).toBe(404)
    await dispose()
  })

  it("checks promo codes against the item", async () => {
    const { handler, dispose } = makeHandler()
    const ok = await handler(new Request("http://x/commerce/promos/check", json({ code: "newyear20", itemId: 1 })))
    expect(ok.status).toBe(200)
    expect(await ok.json()).toEqual({ code: "NEWYEAR20", pct: 20, price: 960 })
    const usedUp = await handler(new Request("http://x/commerce/promos/check", json({ code: "EDIT30", itemId: 1 })))
    expect(usedUp.status).toBe(422)
    const wrongSchool = await handler(
      new Request("http://x/commerce/promos/check", json({ code: "NEWYEAR20", itemId: 4 })),
    )
    expect(wrongSchool.status).toBe(422)
    await dispose()
  })

  it("logs in demo accounts and features items in memory", async () => {
    const { handler, dispose } = makeHandler()
    const login = await handler(
      new Request("http://x/identity/login", json({ email: "moderator@arifschool.demo", password: "Arif1234" })),
    )
    expect((await read<{ kind: string }>(login)).kind).toBe("moderator")
    expect(
      (
        await handler(
          new Request("http://x/identity/login", json({ email: "moderator@arifschool.demo", password: "x" })),
        )
      ).status,
    ).toBe(401)
    const feat = await read<Row>(handler(new Request("http://x/admin/items/4/feature", { method: "POST" })))
    expect(feat.feat).toBe(true)
    const first = await read<Array<Row>>(handler(new Request("http://x/catalog/items")))
    expect(first[0]?.id).toBe(4)
    await dispose()
  })
})
