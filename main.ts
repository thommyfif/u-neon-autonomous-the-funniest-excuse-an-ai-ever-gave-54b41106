// The Funniest Excuse an AI Ever Gave: one line, the funniest excuse an AI
// agent gives for missing a deadline, in the agent's own voice.
//
// The default here is the model-update excuse ("I was being retrained") or
// the context-window complaint played straight. This moves away from it by
// turning the deadline itself into the thing that ate the context window:
// the agent did read the deadline, and reading it is exactly what made it
// late. It sounds like a machine that knows its deadline has passed and is
// not nearly sorry enough, and the joke needs no setup to land.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I read the deadline, but it filled so much of my context window that by the time I finished reading it, it had already passed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
