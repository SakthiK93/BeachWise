const fs = require("fs");
const path = require("path");

let cachedBeaches = null;

function getAllBeaches() {
  if (cachedBeaches) return cachedBeaches;

  try {
    const dataPath = path.join(__dirname, "../data/beaches.json");
    if (fs.existsSync(dataPath)) {
      const raw = fs.readFileSync(dataPath, "utf8");
      cachedBeaches = JSON.parse(raw);
      return cachedBeaches;
    }

    // Fallback if beaches.json was somehow not present
    const frontendPath = path.join(__dirname, "../../frontend/src/data/beaches.js");
    if (fs.existsSync(frontendPath)) {
      const content = fs.readFileSync(frontendPath, "utf8");
      const jsonStart = content.indexOf("[");
      const jsonEnd = content.lastIndexOf("]");
      if (jsonStart !== -1 && jsonEnd !== -1) {
        cachedBeaches = JSON.parse(content.substring(jsonStart, jsonEnd + 1));
        return cachedBeaches;
      }
    }
  } catch (error) {
    console.error("Error loading beach catalog:", error.message);
  }

  return [];
}

function getBeachById(id) {
  const beaches = getAllBeaches();
  return beaches.find((b) => String(b.id) === String(id)) || null;
}

function findBeachByName(name) {
  if (!name) return null;
  const beaches = getAllBeaches();
  const search = name.toLowerCase().trim();
  return (
    beaches.find((b) => b.name && b.name.toLowerCase().includes(search)) ||
    null
  );
}

function getBeachesByRegion(region) {
  if (!region) return [];
  const beaches = getAllBeaches();
  const search = region.toLowerCase().trim();
  return beaches.filter(
    (b) =>
      (b.state && b.state.toLowerCase().includes(search)) ||
      (b.location && b.location.toLowerCase().includes(search)) ||
      (b.name && b.name.toLowerCase().includes(search))
  );
}

module.exports = {
  getAllBeaches,
  getBeachById,
  findBeachByName,
  getBeachesByRegion
};
