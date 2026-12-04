// Entry for the make.fun bounty "One line an AI would say on its first day at work".
// The program writes a single line of text into entry.txt inside the
// output folder named by MAKEFUN_OUTPUT_DIR ("/output" by default).
// The file holds the line exactly as written here, with no trailing
// newline added after it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const firstHalf = "Hi, I'm the new hire — I've read the entire handbook, memorized the org chart,";
const secondHalf = "and already know which meeting could've been an email. Where's the coffee?";
const text = [firstHalf, secondHalf].join(" ");
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), text, "utf8");
