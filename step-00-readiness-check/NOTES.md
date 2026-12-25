Done when: my fork is cloned and opened in Claude Code (which never commits or pushes), both academy skills pass their self-tests, the four founder checks and any toolkit tests I took are recorded here with my starting step, and I have committed, tagged `step-00-done` and pushed it myself in GitHub Desktop.

Route: On my own
Hours: in class 0 · at home 21 · with real people 0 · total 21 (approximate, for Step 00 only)

# Step 00 notes: Are You Ready? Readiness Check

## What I did

- Fork: `AyeshaNasirWebDeveloper/learn-ai-native-startup`, cloned locally with GitHub Desktop; `origin` is my fork and `upstream` is `panaversity/learn-ai-native-startup`. On 2026-12-19 my `main` was at the same commit as upstream (`ed6d812`), so the fork was synced.
- Opened in Claude Code (Claude Desktop, Code tab, Local) on `D:\Practice\learn-ai-native-startup`. In that session Claude Code read `AGENTS.md` (loaded through `CLAUDE.md`) and the Step 00 README.
- Permission rule: the official set-up prompt wrote `.claude/settings.local.json` (git-ignored, mine only). It denies `git commit` and `git push` (Bash and PowerShell), denies setting secrets with `cf` or `wrangler`, and asks before deploys, rollbacks, deletes and database changes. Tested: `git push --dry-run origin main` was refused in both PowerShell and Bash, and nothing was pushed. Not yet tested: the `git commit` deny and the `cf`/`wrangler` rules.
- Skill self-tests in my local session (2026-12-25, Windows 10): both pass. work-checker 51 of 51, practice-questions 33 of 33.
  - On the unmodified scripts (commit `ed6d812`) they failed on Windows: work-checker passed 47 of 51, and practice-questions crashed before printing results. On the same commit in a Linux cloud session both passed.
  - They pass now because of local Windows fixes to `check.py` and `practice.py`. Those fixes are committed in this fork.
  - Upstream issue: not posted by me.

## Founder checks

### A. Time for real people

I can commit 10 hours per week to the academy, including 3 hours during small businesses' weekday working hours (Monday–Friday, 9 AM–5 PM Pakistan time).

My planned weekly split: 0 hours in class, 7 at home and 3 with real people. This is a plan, not the hours I spent on Step 00.

### B. Accounts and money

- Monthly budget: PKR 0 per month of additional spending for the academy and venture, for now. I will use free tiers and free tools wherever possible, and no paid subscription, API usage or infrastructure is added without my reviewing and approving its cost first. My existing Claude subscription is separate from this venture budget.
- Coding assistant: Claude with Claude Code (Claude Desktop).
- GitHub account: AyeshaNasirWebDeveloper.

### C. My venture

Venture: Ledger Desk (the academy's default venture), with a Domain Switch Fork into my own domain later.

Ledger Desk provides AI-assisted bookkeeping services and monthly financial record-closing to help small businesses keep their accounts organised and up to date.

It serves small businesses and independent retailers who need reliable bookkeeping support to manage their financial records and understand their monthly accounts.

### D. My partner or committed expert

- My role: Builder.
- Expert: AI expert for now, still looking for a qualified accountant or bookkeeper to review accounting-related work.
- Founding structure: Solo founder.

## Toolkit tests

Prior experience: I completed Panaversity's Learn MCP bootcamp (steps 0 to 21 and its capstone). It grants no equivalence here. I first chose not to take the seven tests, then decided to take them. Results are below.

### 1. Direct Claude Code from a spec and failure tests

Passed (2026-12-25). My three tests pass. I wrote them myself and Claude didn't edit them. My explanation of each line is in the comments in `test-1/daysOverdue.js`.

### 2. Read a short TypeScript file

Passed. My answers are in `test-2/my-answers.md`.

### 3. Branch, commit and push in GitHub Desktop

Passed (2026-12-25). My fork on GitHub shows the `step-00: readiness check` commit (`d121fa4`) and its `step-00-done` tag, both made and pushed by me. I corrected these notes and removed four screenshots after that tag. The follow-up tag for this correction is `step-00-done-v2`.

### 4. Deploy a Worker that reads a Neon table

Passed (2026-12-25).

- Deployed URL answers: met. The Worker `step00-test4-rowcount` returned HTTP 200 and `{"count":5}` from a Neon table of five fictional rows.
- `.dev.vars` is git-ignored: met (`.gitignore` line 5).
- No connection string in any committed file: met. Claude's scans covered the text files of the original commit (`d121fa4`) before and after I pushed it: the 18 planned files before, and every committed text file after. Both scans found none.
- I can delete the Worker and the database: met, in my judgement. Claude deleted the Worker with my explicit authorization, and its URL then returned HTTP 404. I deleted the Neon project `Ai-Native` myself; on 2026-12-25 Neon listed it under Recently deleted projects, with 7 days left before permanent deletion.
- Evidence: my original screenshot of the Neon deletion is kept on my computer, outside this repo, because it shows my account label and the names of my other projects. I included it in the `step-00-done` commit by mistake, so it is still in that older commit. It shows no credentials.
- Who did what: I created the table and set the secret. Claude wrote the code and ran the deploy after I approved it.

### 5. Explain an agent loop, a tool and an MCP server

Passed. My answers are in `test-5/my-answers.md`.

### 6. Write an Agent Skill that Claude picks at the right time

Passed. The skill loaded for request 1 only, and not for requests 2 and 3. The skill and requests are in `test-6/debrief-skill/`. My screenshots of the three runs are kept on my computer, outside this repo. I included them in the `step-00-done` commit by mistake, so they are still in that older commit.

### 7. Build a golden set and price a model call

Passed (run on 2026-12-20, checked on 2026-12-25). My own calculation matches Claude's check.

- Model: `gemini-3.5-flash-lite`, five calls, 279 input and 8 output tokens.
- Score: 5 of 5.
- Input cost: 279 × $0.30 ÷ 1,000,000 = $0.0000837.
- Output cost: 8 × $2.50 ÷ 1,000,000 = $0.0000200.
- Total equivalent cost at the published price: $0.0001037.
- Actual charge: $0, because the project is on the Free Tier.
- Price source, checked on 2026-12-25: https://ai.google.dev/gemini-api/docs/pricing
- Evidence: `test-7/cases.json` and `test-7/results.json`.

### Where I start

All seven toolkit tests passed. I chose the Step 7 route and skipped the Founder's Toolkit (Steps 1–6), as permitted by the Step 7 README.

## Reflection

- What I learned: I learned how to work with AI tools, understand code, write and test JavaScript functions, work with TypeScript, use GitHub Desktop, and build a small AI-powered workflow. I also learned the importance of checking results, understanding costs, protecting credentials, and following instructions carefully.
- What was hard, and how I got past it: The hardest part was understanding unfamiliar code, debugging issues, and completing the tests without blindly depending on AI. I got through these challenges by breaking tasks into smaller steps, reading the code, asking questions, checking the official instructions, and testing my work before moving forward.
- What I will learn next on my own: I want to improve my JavaScript and TypeScript skills, become more confident in debugging and testing, understand AI agents and MCP applications more deeply, and learn to build reliable AI-powered products independently.
