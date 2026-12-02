import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entryUrl = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryUrl, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(`Characters: ${text.length}`);
console.log("Alarm Clock entry ready in /output/entry.txt");
