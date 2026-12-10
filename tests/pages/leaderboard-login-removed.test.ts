import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

// The backend's POST /api/leaderboard/auth was removed (its lb_session cookie
// guarded nothing), so the login page and its hook are gone too.
describe("leaderboard login route (removed)", () => {
  it.each([
    "src/app/leaderboard/login/page.tsx",
    "src/app/leaderboard/login/layout.tsx",
    "src/lib/hooks/useLeaderboardAuth.ts",
  ])("%s no longer exists", (file) => {
    expect(existsSync(resolve(__dirname, "../..", file))).toBe(false);
  });
});
