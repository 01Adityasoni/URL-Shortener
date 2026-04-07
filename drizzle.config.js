import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    output: './drizzle',
    schema: './models/user.model.js',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL,
    },
});