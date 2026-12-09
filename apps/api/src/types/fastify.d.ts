import "fastify"
import { Pool } from "pg";
import type {auth} from "../lib/auth.ts"

declare module "fastify" {
    interface FastifyInstance{ //we create the fastify instance here
        pg: Pool;
        auth: typeof auth;
    }
}