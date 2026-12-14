// Revised after a local run: output verified at 15 words inside the gate, line unchanged.
// The battery has watched the whole day. It has one sentence left in it,
// and it is spending that sentence the way its owner spent the charge:
// on not answering.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const verdict =
  "You spent 97% of me avoiding the dentist's call; at 3%, I'm finally unavailable too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), verdict, "utf8");
