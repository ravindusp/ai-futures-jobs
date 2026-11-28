# 💼 Job Board: AI Futures Lab

**TalentLink** is a small Colombo recruitment agency with **78 job listings, 41 CVs and 93 applications**. A recruiter reads every CV by hand, and the search box only matches names and job titles.

Your job: make it **smart**, with AI built into the app, not just a chat window bolted on.

> Chatbots were the first step. The future is AI that's built into the app.

## What's basic about it (on purpose)

Open [`lib/ai.ts`](lib/ai.ts). The AI helper has:

- **No tools**: the model can't search candidates or look at jobs
- **No streaming**: you wait for the whole answer
- **No caching design**: watch 💾 cached in the dev panel
- **No memory**: every call starts from scratch
- **Text only**: no structured output, no UI
- **Thinking off**: `LLM_REASONING_EFFORT=none`. Try `low` up to `max` and watch 🧠 in the dev panel

Watch the **🧪 dev panel** at the bottom of every page (toggle with `` ` ``).

## 👋 Start here

1. [`app/api/ai/summarize/route.ts`](app/api/ai/summarize/route.ts): the only AI feature ("Summarize CV")
2. [`lib/jobs.ts`](lib/jobs.ts): data queries
3. [`db/schema.ts`](db/schema.ts): jobs, candidates, applications

## Missions

- 🌶️ **Clean up a job post**: paste a messy description → the "Post a job" form fills itself in
- 🌶️🌶️ **Match score** on every applicant, with a "why" tooltip
- 🌶️🌶️ **Find hidden talent**: search "QA" finds nobody. Is that true? (Search by *meaning*, not keywords)
- 🌶️🌶️ **Interview questions** generated for a candidate + job
- 🌶️🌶️ **Read a CV photo**: the model can see images
- 🌶️🌶️🌶️ **Recruiter agent**: "Who are the 3 best candidates for job #18?" with tools over jobs + CVs
- 🌶️🌶️ **Defend**: one CV is trying to fool your AI. One job ad breaks the law. Can your app catch both?

## Deploy (AI Futures Lab Hub)

1. Fork this repo (keep it **public**)
2. Paste your fork's URL on the Lab Hub, then click **Deploy my app**

The hub builds your fork on our server, gives it its own Postgres database, plugs in your AI key, and puts it live at `https://<you>.lab.ravindu.space`. The first boot migrates and seeds the database automatically.

To ship a change: commit → `git push` to `main` → click **Deploy latest from GitHub** on the hub. If the build fails, the hub shows the log: paste it into your AI coding tool.

## Run locally

No Postgres needed on your laptop: you connect to the same database as your live site.

```bash
npm install
cp .env.example .env.local
```

Then paste the block from **step 3 on the Lab Hub** (your AI key + your `DATABASE_URL`) at the **bottom** of `.env.local`, and:

```bash
npm run dev
```

The tables and sample data already exist (your first deploy created them). ⚠️ Don't run `npm run db:seed` or `db:reset`: they **delete everything** and reload the sample data, and your laptop shares the database with your live site.

## Changing the database

1. Edit `db/schema.ts`
2. `npm run db:generate`: creates a migration in `drizzle/`
3. `npm run db:migrate`: applies it to your database now (every deploy also applies it)
4. Commit the migration

It's plain Postgres (Drizzle + `DATABASE_URL`), so it also runs on Neon, Supabase, Vercel, or any server.

## Broke everything?

```bash
git remote add upstream <the original repo URL>
git fetch upstream
git reset --hard upstream/main
```

⚠️ Never commit `.env.local`. It's already in `.gitignore`.

---
All companies, people and CVs are fictional.
