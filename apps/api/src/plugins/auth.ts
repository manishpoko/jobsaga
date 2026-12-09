//imports the configured better auth instance and exposes it as app.auth

import fp from "fastify-plugin" 

import { auth } from "../lib/auth.js"; 

import type { FastifyInstance } from "fastify"; //this is a defined type we make ourself


//define our auth plugin (similar to a function)
async function authPlugin(app: FastifyInstance) {

    app.decorate("auth", auth) //this exposes the better auth instance as app.auth

}

export default fp(authPlugin); //we are wrapping it inside fp to make it available as a fastify plugin across all files (no encapsulation problem)


//The important change is that this plugin no longer creates Better Auth. It imports the already-configured instance and attaches it to Fastify.