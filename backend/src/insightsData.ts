export interface SummaryInput {
  amount: number;
  date: string; // "YYYY-MM-DD" format
  type: "Income" | "Expense";
  category: string;
  priority: number;
  isRecurring: boolean;
}

export interface SpendingSummary {
  dateFrom: string;
  dateTo: string;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  expensesByCategory: Record<string, number>;
  lowPriorityExpenses: number; // expense amounts with priority 1 or 2
  recurringExpenses: number;
}

export function buildSummary(transactions: SummaryInput[]): SpendingSummary {
    let totalIncome = 0;
    let totalExpenses = 0;
    let totalSavings = 0;
    let lowPriorityExpenses = 0;
    let recurringExpenses = 0;
    const expensesByCategory: Record<string, number> = {};
    let dateFrom = "";
    let dateTo = "";


    const round2 = (n:number) => Math.round(n * 100) / 100;

    for (const t of transactions) {
        // 1. dates first, so no `continue` below can skip them
        if (dateFrom === "" || t.date < dateFrom) dateFrom = t.date;
        if (dateTo === "" || t.date > dateTo) dateTo = t.date;

        // 2. income
        if (t.type === "Income") {
            totalIncome += t.amount;
            continue;
        }

        // 3. savings (type is "Expense", so it must be caught before step 4)
        if (t.category === "Savings") {
            totalSavings += t.amount;
            continue;
        }

        // 4. everything left is a regular expense
        totalExpenses += t.amount;

        expensesByCategory[t.category] = (expensesByCategory[t.category] ?? 0) + t.amount; // reads current inputted number in defined category, if no value, defines it as 0
        
        if (t.priority === 1 || t.priority === 2){
            lowPriorityExpenses += t.amount;

        }

        if (t.isRecurring){
            recurringExpenses += t.amount;
        }
    }

    // 5. return the object in the SpendingSummary shape, with money rounded
    return {
        dateFrom,
        dateTo,
        totalIncome: round2(totalIncome),
        totalExpenses: round2(totalExpenses),
        totalSavings: round2(totalSavings),
        expensesByCategory: Object.fromEntries(
            Object.entries(expensesByCategory).map(([k, v]) => [k, round2(v)])
        ),
        lowPriorityExpenses: round2(lowPriorityExpenses),
        recurringExpenses: round2(recurringExpenses)
    };
}
