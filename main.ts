import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Job: Write the apology-and-refund email for a bakery whose Saturday pre-orders were collected an hour late.

Half done:
"Sorry your bread was late. The oven timer failed at 6:10 a.m., so the first trays came out at 8:05 instead of 7:00. Your order is on us next Saturday — just say your name at the counter."

Note to whoever finishes this: Do not promise a free loaf to everyone. The owner approved refunds only for the 14 pre-paid orders; walk-ins get the apology, not the credit, or Saturday's till loses about $96. The word to avoid is "guarantee" — she said it makes her sound like a chain, and she hates that more than the late oven. Use "on us," keep 6:10 and 8:05 exactly, and end by asking them to reply only if their name was spelled wrong on the bag, because two labels were swapped and that is the complaint she actually fears. Send before 9 a.m.; after that, three customers will be at the counter asking in person, and email will not save you.`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text + "\n");
