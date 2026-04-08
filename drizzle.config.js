import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    output: './drizzle',
    schema: './models/*.js',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL,
    },
}); 