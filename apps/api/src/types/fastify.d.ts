import "fastify"
import { Pool } from "pg";

declare module "fastify" {
    interface FastifyInstance{
        pg: Pool;
        auth: ReturnType<typeof betterAuth>;
    }
}