import express from 'express'; // package exports 1 main function as default, then name it whatever
import cors from 'cors';
import pool from './db.js';
import { validateTransaction } from './validate.js';
import { buildSummary, type SummaryInput } from './insightsData.js';
import { MOCK_INSIGHTS } from './insightsMock.js';
import { validateInsights } from './validateInsights.js';


const app = express(); // <- Server object, the thing that you will attach your routes to and eventually tell to listen 
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json()); //server understands the data the browser sends to it

// this tells my backend that it can communicate with my frontend to avoid a CORS error

const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN ?? "http://localhost:5173";


app.use(cors({
    origin: FRONTEND_ORIGIN, 
}));

//test route
app.get('/', (req,res) => {
    res.send('Jeremys AI dashboard'); 
}); 

// status page that checks whether i can reach the database
app.get("/api/health/db", async (_req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ status: "ok", time: result.rows[0].now });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "error", message: "Database unavailable" });
  }
});

// aligns the react transaction shape with the server 
app.get("/api/transactions", async (_req, res) => {
  try {
    const result = await pool.query(`SELECT id, amount::float8 AS amount, to_char(transaction_date, 'YYYY-MM-DD') AS date, type, category, priority, description, is_recurring AS "isRecurring" FROM transactions ORDER BY transaction_date DESC, created_at DESC`);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load transactions" });
  }
});

app.post("/api/transactions", async (req, res) => {
  const error = validateTransaction(req.body ?? {});
  if (error) {
    res.status(400).json({ error });
    return;
  }

  const { amount, date, type, category, priority, description, isRecurring } =
    req.body;

  try {
    const result = await pool.query(
      `INSERT INTO transactions
         (amount, transaction_date, type, category, priority, description, is_recurring)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [amount, date, type, category, priority, description ?? null, isRecurring]
    );
    res.status(201).json({ id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save transaction" });
  }
});

app.post("/api/insights", async (_req, res) => {
  try {

    const result = await pool.query(`
      SELECT
      amount::float8 AS amount,
      to_char(transaction_date, 'YYYY-MM-DD') AS date, 
      type,
      category,
      priority, 
      is_recurring AS "isRecurring"
    FROM transactions`);

    const rows = result.rows as SummaryInput[];

    // 2. nothing to analyse: refuse before doing any work
    if (rows.length === 0) {
      res.status(400).json({ error: "Add some transactions first." });
      return;
    }

    const summary = buildSummary(rows);
    const mode = process.env.INSIGHTS_MODE ?? "mock";

    if (mode === "mock"){
      const problem = validateInsights(MOCK_INSIGHTS);
      if (problem) {
        console.error("Invalid insights:", problem);
        res.status(502).json({ error: "Insights were invalid." });
      return;
      }
      res.json({ insights: MOCK_INSIGHTS, summary});
      return;
    }

    res.status(501).json({ error: "Live mode not set up yet." });

  } catch (err) {
     res.status(500).json({ error: "Failed to generate insights" });
  }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);

}); 

