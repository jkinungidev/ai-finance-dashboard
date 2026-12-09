import { useState } from "react";
import type { InsightCard } from "./types";
import { API_URL } from "./config";

export function InsightsPanel() {
  const [cards, setCards] = useState<InsightCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/insights`, {
        method: "POST",
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data: { insights: InsightCard[] } = await response.json();
      setCards(data.insights);
    } catch (err) {
      console.error(err);
      setError("Couldn't generate insights. Try again");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="insights-panel">
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate insights"}
      </button>
      {error && <p>{error}</p>}
      {
        <div className="insight-cards">
          {cards.map((card) => (
            <article key={card.headingText} className="insight-card">
              <h3>{card.headingText}</h3>
              <p>{card.insightMessage}</p>
            </article>
          ))}
        </div>
      }
    </section>
  );
}
