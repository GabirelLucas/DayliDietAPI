import fastify from "fastify";
import { env } from "../env/index.js";
import { setupKnex } from "./database.js";
import { randomUUID } from "node:crypto";

const app = fastify();

app.get("/hello", async () => {
  const userTest = await setupKnex("users").insert({
    id : randomUUID(),
    name : "Fulado",
    session_id : randomUUID(),
  }).returning("*"); 

  return userTest;
});

app.listen({
  port: env.PORT
}).then( function () {
  console.log("HTTP Server Running");
}
);