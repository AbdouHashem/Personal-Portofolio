---
name: Package-manager compatibility
description: Keep Replit's provided pnpm usable alongside the version pinned for external hosting.
---

Let the environment select pnpm rather than enabling pnpm's automatic version installation inside Replit.

**Why:** After a deployment-related version pin was introduced, Replit's pnpm recursively tried to install the pinned version instead of starting the preview. Disabling automatic version management restored the preview without removing the deployment pin.

**How to apply:** Preserve this separation when changing the package-manager version or external hosting setup; verify that ordinary pnpm commands still start successfully in Replit.
