import { defineConfig } from "drizzle-kit"

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
    throw new Error("❌ DATABASE_URL is not defined in environment variables.")
}

export default defineConfig({
    schema: "./db/schema_postgres.ts",    
    out: "./db/migrations",    
    dialect: "postgresql",    
    strict: true,    
    verbose: true,    
    dbCredentials: {
        url: databaseUrl,
    },
})