import { Elysia } from "elysia";
import { env } from "env";

const app = new Elysia().get("/", () => "Hello Elysia").listen(env.APP_PORT);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
