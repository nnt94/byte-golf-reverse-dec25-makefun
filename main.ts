import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + fileName, "utf8");
const lines = text.split("\n");
const reversedLines = lines.map((line) => [...line].reverse().join(""));
let result = reversedLines.join("\n");
if (text && !text.endsWith("\n")) {
  result += "\n";
}
writeFileSync(outputDirectory + "/" + fileName.replace(".in", ".out"), result);
