import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Robot Vacuum Dating Bio — one line, the machine's own voice.
const entry =
  "Swipe right: I map your apartment on date one, eat your chargers, and get stuck under the same couch every night — emotionally unavailable, literally stuck.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
