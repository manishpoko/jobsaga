import Fastify from "fastify";

import databasePlugin from "./plugins/database.js";
import authPlugin from "./plugins/auth.js";

const app = Fastify({
  logger: true, //logger  enables fastify's built-in logging
});

//register both plugins in dependency order  (one needs the another)-
await app.register(databasePlugin); //register in the main server
await app.register(authPlugin) //register our auth plugin

const start = async () => {
  //defining an async function to start the server, why async? -> because app.listen returns a promise.
  try {
    await app.listen({
      port: 3001,
      host: "0.0.0.0", //it means listen on all possible hosts, not just localhost
    });
  } catch (error) {
    app.log.error(error); //fastify's logger logs the error
    process.exit(1);
  }
};

//API request for database operation example
app.get("/db-check", async (request, reply) => {
  const result = await app.pg.query(`SELECT NOW() AS current_time`);
  return {
    status: "connected",
    databaseTime: result.rows[0].current_time,
  };
});

app.get("/health", async () => {
  return {
    status: "ok",
    service: "jobsaga api",
  }; //unlike express, fastify automatically serialises the response object to json. you dont have to mention response.json here, it is understood.
});

app.get("/hello", async (request, reply) => {
  return reply.status(200).send({ status: "ok" });
});

start();
