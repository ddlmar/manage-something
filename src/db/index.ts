import { Database } from "bun:sqlite";

export const db = new Database("./src/data/manage_something.sqlite", {
  create: true,
});
