import fs from "node:fs";

const sourcePath = "C:/tmp/armghan-index.js";
const outPath = "outputs/armghan-vibe-article.json";

const source = fs.readFileSync(sourcePath, "utf8");
const start = source.indexOf('{id:"13",title:"Build Apps Faster with Vibe Coding: A Practical Playbook"');
const end = source.indexOf('},{id:"12",title:', start);

if (start === -1 || end === -1) {
  throw new Error("Could not locate target article object in bundle.");
}

const objectSource = source.slice(start, end + 1);
const article = Function(`"use strict"; return (${objectSource});`)();

fs.writeFileSync(outPath, JSON.stringify(article, null, 2), "utf8");
console.log(outPath);
