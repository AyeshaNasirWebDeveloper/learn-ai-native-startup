# Test 2 – My Answers

## 1. `parseBankLines(csv: string): BankLine[]`

- **Takes:** A CSV string containing bank transaction data, including a header row.
- **Returns:** An array of `BankLine` objects. Each object contains a date, description, and numeric amount.
- **Await:** No `await` is used in this function.
- **How it works:** It removes extra whitespace, splits the CSV into rows, skips the header, and converts each row into an object.

## 2. `monthOf(date: string): string`

- **Takes:** A date string.
- **Returns:** A string containing the year and month in `YYYY-MM` format.
- **Await:** No `await` is used.
- **How it works:** It takes the first seven characters of the date string.

## 3. `totalByMonth(lines: BankLine[]): MonthTotal[]`

- **Takes:** An array of bank transaction objects.
- **Returns:** An array of monthly totals. Each object contains a month and its total amount.
- **Await:** No `await` is used.
- **How it works:** It groups transactions by month, adds their amounts, and sorts the results by month.

## 4. `totalsFromCsv(csv: Promise<string>): Promise<MonthTotal[]>`

- **Takes:** A Promise that will provide CSV text.
- **Returns:** A Promise containing an array of monthly totals.
- **Await:** Yes. `await csv` waits for the CSV Promise to resolve before processing the text.
- **How it works:** It waits for the CSV data, parses the bank lines, and calculates monthly totals.

## 5. One way the code could go wrong

The CSV parser uses `row.split(",")`. If a transaction description contains a comma inside quotation marks, it may split the description into incorrect columns and produce wrong data. Also, an invalid amount could become `NaN` when `parseFloat` is used.