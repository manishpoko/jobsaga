import { betterAuth } from "better-auth";

import { FastifyInstance } from "fastify";

export async function authPlugin(app: FastifyInstance) {

  const auth = betterAuth({
    database: app.pg, //already decorated this in the fastify instance
  });


  app.decorate("auth", auth); //now this can be used in authentication routes without needing to initialise for authentication instance themselves everytime
}
