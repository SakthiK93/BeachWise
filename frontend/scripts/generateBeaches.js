import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputFile = path.join(
  __dirname,
  "../src/data/beach dataset.geojson"
);

const outputFile = path.join(
  __dirname,
  "../src/data/beaches.js"
);

function cleanName(name) {
  if (!name) return null;

  return name
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function isEnglishName(name) {
  if (!name) return false;

  const value = name.trim();

  if (value.length < 2) return false;

  if (!/[A-Za-z]/.test(value)) return false;

  const allowed = /^[A-Za-zÀ-ÿ0-9\s.,'&()\-\/]+$/;

  return allowed.test(value);
}

function isPlaceholderName(name) {
  if (!name) return true;

  const value = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  if (/^indian beach\s+\d+$/.test(value)) {
    return true;
  }

  if (/^indian beach$/.test(value)) {
    return true;
  }

  return false;
}

console.log("========================================");
console.log(" BEACH DATASET GENERATOR");
console.log("========================================");

console.log("\nReading beach dataset...");

const rawData = fs.readFileSync(inputFile, "utf8");
const geojson = JSON.parse(rawData);

console.log(`Dataset type: ${geojson.type}`);
console.log(`Total features: ${geojson.features?.length || 0}`);

const indianBeaches = (geojson.features || []).filter((feature) => {
  const p = feature.properties || {};
  const tags = p.tags || {};

  const country =
    p.country ||
    p.ISO3166_1 ||
    p["ISO3166-1"] ||
    tags.country ||
    tags.ISO3166_1 ||
    tags["ISO3166-1"] ||
    "";

  return (
    country === "IN" ||
    country === "India" ||
    country === "india"
  );
});

console.log(`Indian beaches found: ${indianBeaches.length}`);

const activitiesList = [
  "Walking",
  "Photography",
  "Sightseeing",
  "Swimming",
  "Surfing",
  "Boating",
  "Sunset Viewing",
  "Relaxation"
];

const safetyLevels = [
  "Very Safe",
  "Safe",
  "Moderate"
];

const descriptions = [
  (name, state) =>
    `${name} is a beautiful coastal destination in ${state}, known for its scenic shoreline and relaxing atmosphere.`,

  (name, state) =>
    `Discover the natural beauty of ${name}, a coastal destination in ${state}, offering peaceful surroundings and beautiful sea views.`,

  (name, state) =>
    `${name} is a coastal spot in ${state}, ideal for enjoying the sea, photography and a relaxing beach experience.`,

  (name, state) =>
    `Enjoy the scenic coastline of ${name} in ${state}, with opportunities for sightseeing, photography and outdoor activities.`,

  (name, state) =>
    `${name} offers a pleasant coastal escape in ${state}, making it a great destination for visitors looking to enjoy the beach.`
];

const beaches = [];

let removedPlaceholder = 0;
let removedNonEnglish = 0;
let removedNoName = 0;

for (const feature of indianBeaches) {
  const p = feature.properties || {};
  const tags = p.tags || {};
  const geometry = feature.geometry || {};

  const englishName =
    tags["name:en"] ||
    p["name:en"] ||
    tags.name_en ||
    p.name_en ||
    null;

  const normalName =
    tags.name ||
    p.name ||
    null;

  let rawName = englishName || normalName;

  if (!rawName) {
    removedNoName++;
    continue;
  }

  if (isPlaceholderName(rawName)) {
    removedPlaceholder++;
    continue;
  }

  if (!isEnglishName(rawName)) {
    removedNonEnglish++;
    continue;
  }

  const name = cleanName(rawName);

  if (!name) {
    removedNoName++;
    continue;
  }

  if (isPlaceholderName(name)) {
    removedPlaceholder++;
    continue;
  }

  const state =
    p.state ||
    p.region ||
    tags.state ||
    tags["addr:state"] ||
    "India";

  const city =
    p.city ||
    p.town ||
    p.village ||
    tags.city ||
    tags.town ||
    tags.village ||
    "";

  const location = city
    ? `${city}, ${state}`
    : state;

  let coordinates = null;

  if (
    geometry.type === "Point" &&
    Array.isArray(geometry.coordinates) &&
    geometry.coordinates.length >= 2
  ) {
    coordinates = {
      longitude: geometry.coordinates[0],
      latitude: geometry.coordinates[1]
    };
  }

  const shuffledActivities = [...activitiesList].sort(
    () => Math.random() - 0.5
  );

  const activities = shuffledActivities.slice(
    0,
    2 + Math.floor(Math.random() * 3)
  );

  const rating = Number(
    (4.0 + Math.random() * 0.9).toFixed(1)
  );

  const safetyLevel =
    safetyLevels[
      Math.floor(Math.random() * safetyLevels.length)
    ];

  const description =
    descriptions[
      Math.floor(Math.random() * descriptions.length)
    ](name, state);

  beaches.push({
    id: beaches.length + 1,
    name,
    location,
    state,
    country: "India",
    description,
    image: "/beaches/default-beach.jpg",
    rating,
    activities,
    safetyLevel,
    coordinates
  });
}

const uniqueBeaches = [];
const seen = new Set();

for (const beach of beaches) {
  const key = beach.name
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  if (seen.has(key)) {
    continue;
  }

  seen.add(key);

  uniqueBeaches.push({
    ...beach,
    id: uniqueBeaches.length + 1
  });
}

const fileContent = `const beaches = ${JSON.stringify(
  uniqueBeaches,
  null,
  2
)};

export default beaches;
`;

fs.writeFileSync(
  outputFile,
  fileContent,
  "utf8"
);

console.log("\n========================================");
console.log(" GENERATION COMPLETE");
console.log("========================================");

console.log(`Indian records: ${indianBeaches.length}`);
console.log(`Valid English beaches: ${uniqueBeaches.length}`);
console.log(`Removed placeholders: ${removedPlaceholder}`);
console.log(`Removed non-English names: ${removedNonEnglish}`);
console.log(`Removed without names: ${removedNoName}`);
console.log(`Duplicates removed: ${beaches.length - uniqueBeaches.length}`);

console.log(`\nSaved to: ${outputFile}`);