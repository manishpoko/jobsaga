//this file handles the fastify database setup -> exposes pool as app.pg

import { pool } from "../lib/db.js";
import type { FastifyInstance } from "fastify";

import fp from "fastify-plugin";

async function databasePlugin(app: FastifyInstance) {
  //attach the db pool to the fastify application. under the name "pg"-
  app.decorate("pg", pool);

  //close db connections when fastify shuts down-
  app.addHook("onClose", async () => {
    //onClose runs when fastify instance shuts down
    await pool.end();
  });
}

export default fp(databasePlugin);
