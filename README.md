# Task Manager (PERN Stack)

A simple app where you register an account, log in, and manage your own private task list. Built with Postgres, Express, React, and Node — this doc assumes zero coding experience.

## What's in this project

```
pern-task-manager/
  server/     -> Express API + Postgres queries (the "backend")
  client/     -> React app (what the user sees, the "frontend")
```

## Step 1 — Install the tools you need (one-time setup)

1. **Node.js** — download and install from https://nodejs.org (choose the LTS version). This gives you `node` and `npm` in your terminal.
2. **PostgreSQL** — either:
   - Install it locally from https://www.postgresql.org/download/, or
   - Skip local install and create a free database at https://neon.tech or https://supabase.com — either gives you a connection URL to paste in step 3.
3. **A code editor** — install [VS Code](https://code.visualstudio.com) (optional but recommended for viewing/editing files).

Check Node installed correctly by opening a terminal and running:
```
node -v
npm -v
```
Both should print a version number.

## Step 2 — Set up the database

If you installed Postgres locally, create a database and load the schema:
```
createdb taskmanager
psql -U your_username -d taskmanager -f server/schema.sql
```

If you're using Neon/Supabase instead, open their SQL editor in the browser, paste the contents of `server/schema.sql`, and run it. Then copy the connection URL they give you — you'll need it next.

## Step 3 — Configure and start the server (backend)

```
cd server
cp .env.example .env
```

Open `.env` in a text editor and fill in:
- `DATABASE_URL` — your Postgres connection string
- `JWT_SECRET` — any long random string (this signs login tokens)

Then install dependencies and start it:
```
npm install
npm run dev
```

You should see: `Server listening on http://localhost:5000`. Leave this terminal window running.

## Step 4 — Start the client (frontend)

Open a **new** terminal window (keep the server one running):
```
cd client
npm install
npm run dev
```

It will print a local address, usually `http://localhost:5173`. Open that in your browser.

## Step 5 — Use the app

1. Click **Register**, create an account with any email/password (6+ characters).
2. You'll be logged in automatically and see your empty task list.
3. Add, check off, and delete tasks — each is saved to your Postgres database, tied to your account.
4. Refresh the page or log out and back in — your tasks persist.

## How it fits together (for learning)

- **`server/routes/auth.js`** — handles register/login, hashes passwords with bcrypt, issues a JWT (a signed token proving who you are).
- **`server/middleware/auth.js`** — checks that JWT on every task-related request before letting it through.
- **`server/routes/tasks.js`** — the actual CRUD (create/read/update/delete) logic, always filtered by `user_id` so you only ever see your own tasks.
- **`client/src/api.js`** — every network call from React to Express goes through here, automatically attaching your login token.
- **`client/src/pages/*.jsx`** — the three screens (Login, Register, Tasks) users interact with.

## Next steps once this works

- Add due dates or categories to tasks (extend `schema.sql`, then the routes, then the UI).
- Deploy: frontend to Vercel/Netlify, backend to Render/Railway, database to Neon/Supabase.
- Add password reset, or a "forgot password" email flow.

If anything breaks, copy the error message from the terminal — that's the fastest way to debug it, even without a coding background.
