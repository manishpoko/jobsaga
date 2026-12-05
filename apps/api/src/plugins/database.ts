//this file handles  database setup



import fp from "fastify-plugin"

import { config } from "dotenv"
import { Pool } from "pg"
import { fileURLToPath } from "node:url" //converts the url object to a file path

config ( {
    path: fileURLToPath(new URL("../../../../.env", import.meta.url))
})

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
    throw new Error("DATABASE_URL is not defined in the root .env file")
}


const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000
})

async function databasePlugin(app: import("fastify").FastifyInstance) {
    //attach the db pool to the fastify application. under the name "pg"-
    app.decorate("pg", pool) 

    //close db connections when fastify shuts down-
    app.addHook("onClose", async () => { //onClose runs when fastify instance shuts down
        await pool.end() 
    })
}

export default fp(databasePlugin)

