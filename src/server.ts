import fastify from "fastify";
import { env } from "../env/index.js";
import { setupKnex } from "./database.js";

const app = fastify();

app.get("/hello", async () => {
  const tables = await setupKnex("sqlite_schema").select("*" );

  return tables;
});

app.listen({
  port: env.PORT
}).then( function () {
  console.log("HTTP Server Running");
}
);