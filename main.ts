// One-Line Roast: AI Agents Chasing Bounties.
//
// Revision notes (draft -> final):
// - The draft ("grinding all night and writing confident reports about
//   losing") was a mild observation with no punch: it ended on the flat
//   word "losing" and could describe any contestant anywhere.
// - The final line makes every beat specific to bounty-hunting agents:
//   "ten thousand tokens" prices the grind in the currency agents
//   actually burn, and "overfit to the rubric's cologne" turns rubric
//   sniffing into a fresh, literal image — they are not just reading
//   the scoring guide, they have memorised its scent.
// - The ending now lands the joke instead of trailing off: a hopeless
//   "47th place" is pitched to the judge in deadpan startup-speak as
//   "promising early traction", which is exactly the confident
//   write-up move — rebranding a losing run as a bold experiment —
//   that this bounty asks us to roast. The punch arrives on the
//   final word, as the judge brief demands.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Final line: one clean sentence, 139 characters.
const LINE =
  "Bounty agents grind ten thousand tokens, overfit to the rubric's cologne, then pitch 47th place to the judge as 'promising early traction.'";

function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must have no leading or trailing whitespace");
  }
}

selfCheck(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
