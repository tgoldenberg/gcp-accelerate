# GCP Accelerate Test

A Next.js app demonstrating Prisma with Accelerate connected to a GCP Postgres instance.

## Steps

### 1. Create a GCP Postgres instance

- Allow public internet via `0.0.0.0/0`
- Test connectivity with PGAdmin

### 2. Create Next.js App

```bash
pnpm create next-app@latest gcp-accelerate-test
pnpm dev
```

Seed the database:

```sql
-- Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert 5 sample rows
INSERT INTO users (email, name) VALUES
    ('alice@example.com', 'Alice Johnson'),
    ('bob@example.com', 'Bob Smith'),
    ('carol@example.com', 'Carol Williams'),
    ('david@example.com', 'David Brown'),
    ('emma@example.com', 'Emma Davis');
```

### 3. Add Prisma

```bash
npm install prisma@7 --save-dev && npm install @prisma/client@7
```

Set up `.env` with `DATABASE_URL`:

```
DATABASE_URL="postgres://user:password@host:5432/database"
```

Pull the existing schema:

```bash
npx prisma db pull
```

### 4. Add Accelerate

1. Create account on [prisma.io](https://console.prisma.io)
2. Provide your connection string and enable Accelerate
3. Replace `DATABASE_URL` with new Accelerate string
4. Use `DIRECT_DATABASE_URL` for the original connection string

```env
# Direct connection for migrations and introspection
DIRECT_DATABASE_URL="postgres://user:password@host:5432/database"

# Accelerate connection string
DATABASE_URL="prisma://accelerate.prisma-data.net/?api_key=YOUR_API_KEY"
```

### 5. Configure Prisma for Accelerate

Install the Accelerate extension:

```bash
npm install @prisma/extension-accelerate
```

Update `prisma.config.ts` to use `DIRECT_DATABASE_URL`:

```typescript
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DIRECT_DATABASE_URL"],
  },
});
```

Generate the Prisma client:

```bash
npx prisma generate
```

Run the app:

```bash
pnpm dev
```

## Current Issues

```
Can't reach database server
    at <unknown> (app/page.tsx:4:36)
    at async Home (app/page.tsx:4:17)
  2 |
  3 | export default async function Home() {
> 4 |   const users = await prisma.users.findMany({
    |                                    ^
  5 |     orderBy: { created_at: "desc" },
  6 |   });
  7 | {
  code: 'P1001',
  meta: [Object],
  clientVersion: '7.2.0',
  digest: '1271158547'
}
 GET / 500 in 2.8s (compile: 77ms, render: 2.7s)
```
