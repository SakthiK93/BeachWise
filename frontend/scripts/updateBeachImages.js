import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const beachesPath = path.join(__dirname, "../src/data/beaches.js");
let content = fs.readFileSync(beachesPath, "utf8");

// 1. Replace broken /beaches/default-beach.jpg with /beaches/default_beach.webp
content = content.split("/beaches/default-beach.jpg").join("/beaches/default_beach.webp");

// 2. Curate images for known beach names in dataset
const imageMap = {
  "Perumpally": "/beaches/perumpally.jpg",
  "Arossim Beach": "/beaches/arossim-beach.jpg",
  "Kalapathar Beach": "/beaches/kalapathar-beach.jpg",
  "Kovalam Beach": "/beaches/kovalam-beach.jpg",
  "Promenade Beach": "/beaches/promenade.jpg",
  "Blue Flag Beach": "/beaches/blue-flag-beach.jpg"
};

for (const [beachName, imgUrl] of Object.entries(imageMap)) {
  const regex = new RegExp(`("name":\\s*"${beachName}"[\\s\\S]*?"image":\\s*)"[^"]+"`, "g");
  content = content.replace(regex, `$1"${imgUrl}"`);
}

fs.writeFileSync(beachesPath, content, "utf8");
console.log("Successfully updated image paths in src/data/beaches.js!");
