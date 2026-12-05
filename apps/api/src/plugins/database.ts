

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


//export the connection pool instance to be used anywhere -
export const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000
})

pool.on("error", (error) => {
    console.error("unexpected postgresql error", error)
}) 


