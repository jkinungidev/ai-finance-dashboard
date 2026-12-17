# AI Finance Dashboard

![CI](https://github.com/jkinungidev/ai-finance-dashboard/actions/workflows/ci.yml/badge.svg)

Live demo: https://ai-finance-dashboard-beige.vercel.app

The demo runs in mock mode, so the insight cards are sample content for now.

- The public demo has no login, so anyone can add data to the shared database.

A personal finance dashboard where you log your income and expenses, see where the money goes, and get short AI-written insights about your spending. It's for anyone who wonders where their pay went a couple of days after payday, or who wants to be more deliberate with their money.

I built it to practice the stack employers are hiring for in software and security work. In my industry capstone, a six-person agile team project, I got little practice across the full stack, so I picked a project that makes me build every layer: the interface, the API, the database, the AI integration and the CI pipeline.

## Screenshot

![AI Finance Dashboard showing the spending chart and four insight      cards](docs/screenshot.png)

## Features

- Log income and expenses with category, priority and recurring flag
- Live spending-by-category chart
- AI insight cards generated from a summary of your spending

## How the AI insights work

- When you press "Generate insights", the server reads your transactions from the database and boils them down to a summary: totals per category, income against spending, savings, low-priority spending and recurring costs.
- Ids and free-text descriptions are left out, so text typed into a transaction can't end up in the AI prompt.
- The server validates whatever comes back (the shape of each card, its tone, its category and the number of cards) before the browser sees it.
- Right now the AI step is a built-in mock reply that goes through the same validation, because I haven't set up a Claude API key yet.
- Connecting the live Claude call is the next milestone.

## Tech stack

| Layer    | Tools                                       |
| -------- | ------------------------------------------- |
| Frontend | React, TypeScript, Vite, Recharts           |
| Backend  | Node.js, Express 5, TypeScript              |
| Database | PostgreSQL                                  |
| AI       | Anthropic Claude API (mock mode by default) |
| CI       | GitHub Actions                              |

## Run it locally

Requires Node 22 and PostgreSQL.

```bash
git clone https://github.com/jkinungidev/ai-finance-dashboard.git
cd ai-finance-dashboard

# database
createdb -U postgres finance_dashboard
psql -U postgres -d finance_dashboard -f backend/db/schema.sql

# backend (http://localhost:3000)
cd backend
cp .env.example .env      # on Windows: copy .env.example .env, then edit the password
npm install
npm run dev

# frontend (http://localhost:5173), in a second terminal
cd frontend
npm install
npm run dev
```

## Known limitations

- Date validation checks the `YYYY-MM-DD` shape, not that the date exists
- No upper limit check on amount
- The whole transaction list is re-fetched after each save (would need pagination at scale)
- Insights are generated on demand and don't refresh when transactions change
