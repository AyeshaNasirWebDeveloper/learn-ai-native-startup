// Test 7: five golden-set calls to Gemini 3.5 Flash-Lite on the free tier.
// Reads GEMINI_API_KEY from .env in this folder. Never prints the key.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const MODEL = "gemini-3.5-flash-lite";
// Published standard prices, USD per 1 million tokens (ai.google.dev/pricing, read 2026-12-20).
const PRICE_IN = 0.30;
const PRICE_OUT = 2.50; // includes thinking tokens

const envPath = join(here, ".env");
if (!existsSync(envPath)) { console.log("STOP: .env not found in this folder."); process.exit(1); }
const keyLine = readFileSync(envPath, "utf8").split(/\r?\n/).find((l) => /^\s*GEMINI_API_KEY\s*=/.test(l));
const key = keyLine ? keyLine.split("=").slice(1).join("=").trim().replace(/^["']|["']$/g, "") : "";
if (!key) { console.log("STOP: GEMINI_API_KEY is not set in .env."); process.exit(1); }

const API = "https://generativelanguage.googleapis.com/v1beta";
const headers = { "Content-Type": "application/json", "x-goog-api-key": key };

// Step 1: read-only check that the model exists for this key. No generation call.
const meta = await fetch(`${API}/models/${MODEL}`, { headers: { "x-goog-api-key": key } });
if (!meta.ok) { console.log(`STOP: model check returned HTTP ${meta.status}. No generation call was made.`); process.exit(1); }
const info = await meta.json();
console.log(`Model check OK: ${info.name}`);

const cases = JSON.parse(readFileSync(join(here, "cases.json"), "utf8"));
const categories = "Office expenses, Sales revenue, Utilities, Equipment, Rent expense";
const records = [];

// Step 2: exactly one call per case. No retries: any error stops the run.
for (const c of cases) {
  const prompt = `Categorize this bank line for a small business's books. Reply with only the category name, nothing else.\n\nBank line: ${c.bank_line}\n\nCategories: ${categories}`;
  const res = await fetch(`${API}/models/${MODEL}:generateContent`, {
    method: "POST",
    headers,
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0 } }),
  });
  if (!res.ok) { console.log(`STOP on case ${c.id}: HTTP ${res.status}. No retry. Results so far saved.`); break; }
  const body = await res.json();
  const got = (body.candidates?.[0]?.content?.parts?.[0]?.text ?? "").trim();
  const u = body.usageMetadata ?? {};
  const tokensIn = u.promptTokenCount ?? 0;
  const tokensOut = (u.candidatesTokenCount ?? 0) + (u.thoughtsTokenCount ?? 0);
  const costUsd = (tokensIn * PRICE_IN + tokensOut * PRICE_OUT) / 1_000_000;
  const correct = got.toLowerCase() === c.expected.toLowerCase();
  records.push({ id: c.id, bank_line: c.bank_line, expected: c.expected, got, correct, tokens_in: tokensIn, tokens_out: tokensOut, cost_usd_equivalent: Number(costUsd.toFixed(8)) });
  console.log(`case ${c.id}: got "${got}" expected "${c.expected}" ${correct ? "RIGHT" : "WRONG"} in=${tokensIn} out=${tokensOut}`);
}

const score = records.filter((r) => r.correct).length;
const totalCost = records.reduce((s, r) => s + r.cost_usd_equivalent, 0);
const summary = { model: MODEL, access_checked: new Date().toISOString(), calls: records.length, score: `${score} of ${records.length}`, total_tokens_in: records.reduce((s, r) => s + r.tokens_in, 0), total_tokens_out: records.reduce((s, r) => s + r.tokens_out, 0), equivalent_cost_usd: Number(totalCost.toFixed(8)), actual_charge_usd: 0, price_basis: { input_per_million: PRICE_IN, output_per_million: PRICE_OUT } , records };
writeFileSync(join(here, "results.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(`Score ${summary.score}. Tokens in ${summary.total_tokens_in}, out ${summary.total_tokens_out}. Equivalent cost USD ${summary.equivalent_cost_usd}. Actual charge USD 0.`);
