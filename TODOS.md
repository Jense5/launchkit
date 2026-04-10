# TODOs

## Client-Facing Dashboard Access
**What:** Extend Firebase Auth to support non-@jbcapital.be users (agency clients) accessing the dashboard.
**Why:** Current setup restricts all auth to @jbcapital.be. When the agency dashboard has client-facing features (progress tracking, deliverable review), clients will need access.
**Pros:** Enables client self-service for status checks, reduces back-and-forth via Telegram.
**Cons:** Adds complexity to auth (invite-based access, role-based permissions), Firestore rules need per-client scoping.
**Context:** Firebase Auth supports multiple providers and custom claims. Options: (1) add client emails to an allowlist in Firestore, check in getSessionUser(), (2) use Firebase custom claims for roles (admin vs client), (3) generate magic links via Firebase Admin SDK. The ops engine (launchkit-ops) currently handles all client comms. This TODO triggers when a client asks "can I check my progress myself?"
**Depends on:** Firebase migration complete, at least one dashboard feature that clients would want to see.
