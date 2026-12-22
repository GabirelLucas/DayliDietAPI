import knex from "knex";
import type { Knex } from "knex";
import { env } from "../env/index.js";

export const config: Knex.Config = {
  client: "sqlite3",
  connection: {
    filename: env.DATABASE_URL,
  },
  useNullAsDefault : true
};

export const setupKnex = knex(config);