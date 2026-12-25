export interface BankLine {
  date: string;
  description: string;
  amount: number;
}

export interface MonthTotal {
  month: string;
  total: number;
}

export function parseBankLines(csv: string): BankLine[] {
  const rows = csv.trim().split("\n").slice(1);
  return rows.map((row) => {
    const [date, description, amount] = row.split(",");
    return { date, description, amount: parseFloat(amount) };
  });
}

export function monthOf(date: string): string {
  return date.slice(0, 7);
}

export function totalByMonth(lines: BankLine[]): MonthTotal[] {
  const totals = new Map<string, number>();
  for (const line of lines) {
    const month = monthOf(line.date);
    totals.set(month, (totals.get(month) ?? 0) + line.amount);
  }
  return [...totals.entries()]
    .map(([month, total]) => ({ month, total }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

export async function totalsFromCsv(csv: Promise<string>): Promise<MonthTotal[]> {
  const text = await csv;
  return totalByMonth(parseBankLines(text));
}
