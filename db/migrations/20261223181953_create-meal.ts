import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("meals", (table) => {
    table.text("name").notNullable();
    table.text("description").notNullable();
    table.dateTime("dateTime").notNullable();
    table.boolean("is_on_diet").notNullable();
  });
}


export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("meals");
}

