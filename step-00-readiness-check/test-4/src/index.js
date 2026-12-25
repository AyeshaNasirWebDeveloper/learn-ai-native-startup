// Test 4 Worker: returns the number of rows in bank_lines. Test data only.
// DATABASE_URL is a Worker secret set by you; it is never written in this file.
import { neon } from "@neondatabase/serverless";

export default {
  async fetch(request, env) {
    if (!env.DATABASE_URL) {
      return Response.json({ error: "DATABASE_URL is not set" }, { status: 500 });
    }
    try {
      const sql = neon(env.DATABASE_URL);
      const rows = await sql`SELECT count(*)::int AS count FROM bank_lines`;
      return Response.json({ count: rows[0].count });
    } catch {
      // Keep database error details out of the response.
      return Response.json({ error: "query failed" }, { status: 500 });
    }
  },
};
