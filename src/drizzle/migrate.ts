import { migrate } from "drizzle-orm/mysql2/migrator";
import { db } from "./db";

async function main() {
    // This will run migrations on the database, skipping the ones already applied.
    await migrate(db, { migrationsFolder: "src/drizzle/migrations" });
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
