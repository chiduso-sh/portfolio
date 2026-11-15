import { drizzle } from "drizzle-orm/neon-http";
import { serverEnv } from "@/lib/env";

export const getDb = () => drizzle(serverEnv().DATABASE_URL);
