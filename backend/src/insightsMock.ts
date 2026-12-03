export type TransactionCategory =
  | "Groceries" | "Bills" | "Transport" | "Entertainment"
  | "Health" | "Shopping" | "Other" | "Savings";

export type ToneLabel = "Positive" | "Warning" | "Note";

export interface InsightCard {
  headingText: string;
  insightMessage: string;
  category?: TransactionCategory;
  amount?: number;
  toneLabel: ToneLabel;
}

export const MOCK_INSIGHTS: InsightCard[] = [
    {
        headingText: "Entertainment is the biggest spending category",
        insightMessage: "You spent $100 on entertainment. Consider this a target for future",
        category: "Entertainment",
        amount: 120,
        toneLabel: "Note",
    },

    {
        headingText: "Transport is a small expense",
        insightMessage: "Consistent usage on transport, keep at it",
        amount: 25,
        category: "Transport",
        toneLabel: "Positive",
    },

    {
        headingText: "Shopping is your second-largest spend",
        insightMessage: "You spent $70 on shopping, more than on transport or groceries. Check whether all of it was needed.",
        category: "Shopping",
        amount: 70,
        toneLabel: "Warning",
    },

    {
    headingText: "You set aside $40 as savings",
    insightMessage: "Savings are tracked separately from spending, so this $40 doesn't count against your budget. Keep it going.",
    amount: 40,
    toneLabel: "Positive",
    },
 
];