import { CATEGORIES } from "./validate.js";

const TONES = ["Positive", "Warning", "Note"];

export function validateInsights(data: unknown): string | null {
  if (!Array.isArray(data)) return "Insights must be a list.";

  if (data.length < 1 || data.length > 6) return "Insights must contain 1 to 6 cards.";


  for (const card of data) {
    // YOUR PART 2: card must be an object (not null, not a string).
    if (typeof card !== "object" || card === null) return "Each insight must be an object.";
    const c = card as Record<string, unknown>;

    // YOUR PART 3: headingText and insightMessage must be non-empty strings
    //              (heading max 80 characters, message max 300).

    if (typeof c.headingText !== "string" || c.headingText.trim() === "" || c.headingText.length > 80 ) {
        return "Invalid heading";
    }

    if (typeof c.insightMessage !== "string" || c.insightMessage.trim() === "" || c.insightMessage.length > 300) {
        return "Invalid message";
    }

    // YOUR PART 4: toneLabel must be one of TONES.

    if (!TONES.includes(c.toneLabel as string)) return "Invalid tone label.";

    // YOUR PART 5: if category is present, it must be one of CATEGORIES.

    if (c.category !== undefined && !CATEGORIES.includes(c.category as string)){
        return "Invalid category.";
    }
    // YOUR PART 6: if amount is present, it must be a finite number >= 0.

    if(
        c.amount !== undefined &&
            (typeof c.amount !== "number" || !Number.isFinite(c.amount) || c.amount < 0)
    ) {
        return "Invalid amount";
    }
  }
  return null;
}

