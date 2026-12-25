# Test 4 preparation (carried out on 2026-12-25)

- Neon test project: **Ai-Native** (Free plan, created by you for this test). You ran `create-table.sql`, and `COUNT(*)` returned 5.
- SQL: `create-table.sql` has no database name in it, so it runs in whichever database the Neon SQL Editor has selected for the Ai-Native project. Check the database selector shows the project's default database before you run it. It uses `CREATE TABLE` without `IF NOT EXISTS`, so if `bank_lines` already exists the statement fails and changes nothing.
- Check before running the SQL (read-only, changes nothing):
  `SELECT to_regclass('public.bank_lines');`
  NULL means the table doesn't exist. Any value means it does, and the SQL must not be run.
  Done: you confirmed the table didn't exist before running the SQL.
- Worker name: `step00-test4-rowcount`. Deploying a Worker with an existing name overwrites that Worker. Before deploying, check your Cloudflare Workers list shows no Worker with this name. If it does, stop and tell me. I can't see your dashboard, so this check is yours.
  Done: you confirmed no Worker had this name. Claude deployed it on 2026-12-25 after you approved it.
- Package versions, checked on npm (registry `latest` tags) on 2026-12-25 and pinned exactly in `package.json`:
  - `@neondatabase/serverless` 1.2.2
  - `wrangler` 4.177.0
  Installed on 2026-12-25 at these versions.
- Cleanup, 2026-12-25: Claude deleted the Worker `step00-test4-rowcount` with your explicit authorization. You deleted the Neon project Ai-Native, which Neon listed under Recently deleted projects with 7 days left.
- Evidence: the original screenshot of the Neon deletion is kept on your computer, outside this repo, because it shows your account label and other project names. It was included in the `step-00-done` commit by mistake, so it is still in that older commit.
