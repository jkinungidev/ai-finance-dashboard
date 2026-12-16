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

  // Assures that each card shows what kind of insight it is, and more details such as which category and the dollar figure if it has one
  return (
    <section className="insights-panel">
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate insights"}
      </button>
      {error && <p>{error}</p>}

      <div className="insight-cards">
        {cards.map((card) => (
          <article
            key={card.headingText}
            className={`insight-card insight-card--${card.toneLabel.toLowerCase()}`}
          >
            <div className="insight-meta">
              <span className="insight-tone">{card.toneLabel}</span>
              {card.category && (
                <span className="insight-category">{card.category}</span>
              )}
            </div>
            <h3>{card.headingText}</h3>
            <p>{card.insightMessage}</p>
            {card.amount !== undefined && (
              <p className="insight-amount">${card.amount.toFixed(2)}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
