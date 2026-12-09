import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Maya, $0, 72h to $500. H0-2 Upwork — Etsy sellers losing phone sales. Checkout fix, $100. "Your buy button hides on phones. Fixed for $100, paid on delivery." H2-10 build with AI. H10-24 Fiverr — Shopify owners, 6s product pages. Under-3s fix, $150. "I cut your page under 3s today for $150." H24-48 Contra — cafes with a blurry Instagram menu. Menu site, $150. "Clean menu page for $150, live tonight." H48-72 Gumroad — newsletter writers, no signup page. Landing page, $100. "Signup page for $100, paid when live." $100+$150+$150+$100=$500. Hour 48, fresh-coffee smell keeps her typing.`;

const OUTPUT_FILE = "entry.txt";

if (!entry) throw new Error("entry is empty");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/${OUTPUT_FILE}`, entry, "utf8");
