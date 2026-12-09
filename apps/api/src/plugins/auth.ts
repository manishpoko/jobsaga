//this is the fastify authentication plugin we make for auth


import fp from "fastify-plugin" //why is this needed, how is it connected?

import { betterAuth } from "better-auth";

import type { FastifyInstance } from "fastify"; //this is a defined type we make ourself


//define our auth plugin (similar to a function)
async function authPlugin(app: FastifyInstance) {

    const secret = process.env.BETTER_AUTH_SECRET
    const baseURL = process.env.BETTER_AUTH_URL

    if(!secret) {
        throw new Error("no BETTER_AUTH_SECRET defined")
    }

    if(!baseURL) {
        throw new Error ("no BETTER_AUTH_URL defined")
    }

    const auth = betterAuth({
        secret,
        baseURL,
        database: app.pg, //retrieves the pool registered by our databasse plugin
        trustedOrigins: [
            process.env.CLIENT_ORIGIN || "http://localhost:3000"
        ] 
    });

    app.decorate("auth", auth) 

}

export default fp(authPlugin) //we are wrapping it inside fp to make it available as a fastify plugin across all files (no encapsulation problem)