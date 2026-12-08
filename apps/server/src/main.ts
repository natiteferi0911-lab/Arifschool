import { NodeHttpServer, NodeRuntime } from "@effect/platform-node"
import { Api } from "@arif/domain/Api"
import { Layer } from "effect"
import { HttpRouter } from "effect/http"
import { HttpApiScalar } from "effect/http-api"
import { createServer } from "node:http"
import { ApiLive } from "./Handlers.ts"

const port = Number(process.env["PORT"] ?? 3000)

const Routes = Layer.mergeAll(ApiLive, HttpApiScalar.layer(Api, { path: "/docs" }))

Layer.launch(HttpRouter.serve(Routes).pipe(Layer.provide(NodeHttpServer.layer(createServer, { port })))).pipe(
  NodeRuntime.runMain,
)
