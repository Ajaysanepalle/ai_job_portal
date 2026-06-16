# Cloudflare D1 Schema Initialization

## Run these SQL commands in Cloudflare D1

```sql
-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    company TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Resumes table
CREATE TABLE IF NOT EXISTS resumes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    filename TEXT NOT NULL,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## How to Initialize D1 Database

1. **Access D1 in Cloudflare Dashboard**
   - Go to `dash.cloudflare.com` → `Workers & Pages` → `D1`
   - Select your database
   - Click on the **Console** tab

2. **Paste and run the SQL above**

3. **Alternative: Use Wrangler CLI**
   ```bash
   npm install -g wrangler
   wrangler d1 execute <database-id> --file schema.sql
   ```

Your backend will now connect to D1 via the API!
