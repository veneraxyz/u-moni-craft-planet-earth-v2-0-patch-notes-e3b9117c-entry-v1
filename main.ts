import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "v2.0.1: Mondays now ship on a staggered rollout. Known issue: the rollout still reaches everyone at once, and the rollback button was never provisioned.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
