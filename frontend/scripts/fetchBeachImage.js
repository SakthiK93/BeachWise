import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataFile = path.join(
  __dirname,
  "../src/data/beaches.js"
);

const imageFolder = path.join(
  __dirname,
  "../public/beaches"
);

const defaultImage = "/beaches/default_beach.webp";

fs.mkdirSync(imageFolder, { recursive: true });

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(text) {
  return normalize(text)
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function getWords(text) {
  return normalize(text)
    .split(" ")
    .filter(word => word.length >= 3)
    .filter(word => ![
      "beach",
      "india",
      "indian",
      "the",
      "and",
      "near"
    ].includes(word));
}

function scoreResult(title, beach) {
  const titleText = normalize(title);
  const beachName = normalize(beach.name);

  let score = 0;

  if (titleText.includes(beachName)) {
    score += 100;
  }

  const words = getWords(beach.name);

  for (const word of words) {
    if (titleText.includes(word)) {
      score += 15;
    }
  }

  const state = normalize(beach.state);

  if (state && titleText.includes(state)) {
    score += 10;
  }

  if (titleText.includes("beach")) {
    score += 5;
  }

  return score;
}

async function searchWikimedia(beach) {
  const queries = [
    `"${beach.name}"`,
    `${beach.name} ${beach.state}`,
    `${beach.name} India`
  ];

  let best = null;

  for (const search of queries) {
    try {
      const url =
        "https://commons.wikimedia.org/w/api.php" +
        "?action=query" +
        "&generator=search" +
        "&gsrnamespace=6" +
        `&gsrsearch=${encodeURIComponent(search)}` +
        "&gsrlimit=20" +
        "&prop=imageinfo" +
        "&iiprop=url" +
        "&iiurlwidth=1000" +
        "&format=json" +
        "&origin=*";

      const response = await fetch(url, {
        headers: {
          "User-Agent":
            "BeachTourismProject/1.0 (educational project)"
        }
      });

      if (!response.ok) {
        continue;
      }

      const data = await response.json();

      const pages = data.query?.pages;

      if (!pages) {
        continue;
      }

      const results = Object.values(pages);

      for (const page of results) {
        const imageInfo = page.imageinfo?.[0];

        if (!imageInfo) {
          continue;
        }

        const score = scoreResult(
          page.title,
          beach
        );

        if (!best || score > best.score) {
          best = {
            score,
            title: page.title,
            url:
              imageInfo.thumburl ||
              imageInfo.url
          };
        }
      }

      if (best && best.score >= 100) {
        break;
      }

      await sleep(150);
    } catch (error) {
      console.log(
        `Search failed: ${beach.name}`
      );
    }
  }

  if (!best) {
    return null;
  }

  if (best.score < 30) {
    return null;
  }

  return best;
}

async function downloadImage(url, filePath) {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "BeachTourismProject/1.0 (educational project)"
      }
    });

    if (!response.ok) {
      return false;
    }

    const buffer = Buffer.from(
      await response.arrayBuffer()
    );

    if (buffer.length < 5000) {
      return false;
    }

    fs.writeFileSync(
      filePath,
      buffer
    );

    return true;
  } catch {
    return false;
  }
}

function readBeaches() {
  const content = fs.readFileSync(
    dataFile,
    "utf8"
  );

  const match = content.match(
    /const beaches = (\[[\s\S]*\]);\s*export default beaches;/
  );

  if (!match) {
    throw new Error(
      "Could not read beaches.js"
    );
  }

  return JSON.parse(match[1]);
}

function saveBeaches(beaches) {
  const output =
`const beaches = ${JSON.stringify(
  beaches,
  null,
  2
)};

export default beaches;
`;

  fs.writeFileSync(
    dataFile,
    output,
    "utf8"
  );
}

async function processBeach(beach, index, total) {
  console.log(
    `[${index + 1}/${total}] ${beach.name}`
  );

  const existingImage =
    beach.image &&
    beach.image !== defaultImage
      ? beach.image
      : null;

  if (existingImage) {
    const existingFile =
      path.join(
        imageFolder,
        path.basename(existingImage)
      );

    if (fs.existsSync(existingFile)) {
      console.log("  ✓ Existing image");
      return "existing";
    }
  }

  const result =
    await searchWikimedia(beach);

  if (!result) {
    beach.image = defaultImage;
    beach.imageSource = null;

    console.log(
      "  - No reliable image found"
    );

    return "none";
  }

  const filename =
    `${slugify(beach.name)}.jpg`;

  const filePath =
    path.join(
      imageFolder,
      filename
    );

  const localPath =
    `/beaches/${filename}`;

  if (fs.existsSync(filePath)) {
    beach.image = localPath;
    beach.imageSource =
      `Wikimedia Commons - ${result.title}`;

    console.log(
      "  ✓ Already downloaded"
    );

    return "downloaded";
  }

  const downloaded =
    await downloadImage(
      result.url,
      filePath
    );

  if (!downloaded) {
    beach.image = defaultImage;
    beach.imageSource = null;

    console.log(
      "  ✗ Download failed"
    );

    return "failed";
  }

  beach.image = localPath;

  beach.imageSource =
    `Wikimedia Commons - ${result.title}`;

  console.log(
    `  ✓ Downloaded (${result.title})`
  );

  return "downloaded";
}

async function main() {
  console.log(
    "========================================"
  );

  console.log(
    " BEACH IMAGE DOWNLOADER"
  );

  console.log(
    "========================================\n"
  );

  const beaches =
    readBeaches();

  console.log(
    `Total beaches: ${beaches.length}\n`
  );

  let downloaded = 0;
  let existing = 0;
  let none = 0;
  let failed = 0;

  const batchSize = 4;

  for (
    let i = 0;
    i < beaches.length;
    i += batchSize
  ) {
    const batch =
      beaches.slice(
        i,
        i + batchSize
      );

    const results =
      await Promise.all(
        batch.map(
          (beach, batchIndex) =>
            processBeach(
              beach,
              i + batchIndex,
              beaches.length
            )
        )
      );

    for (const result of results) {
      if (result === "downloaded") {
        downloaded++;
      } else if (result === "existing") {
        existing++;
      } else if (result === "none") {
        none++;
      } else if (result === "failed") {
        failed++;
      }
    }

    saveBeaches(beaches);

    await sleep(200);
  }

  saveBeaches(beaches);

  console.log(
    "\n========================================"
  );

  console.log(
    " IMAGE DOWNLOAD COMPLETE"
  );

  console.log(
    "========================================"
  );

  console.log(
    `Total beaches : ${beaches.length}`
  );

  console.log(
    `Downloaded    : ${downloaded}`
  );

  console.log(
    `Existing      : ${existing}`
  );

  console.log(
    `No image      : ${none}`
  );

  console.log(
    `Failed        : ${failed}`
  );

  console.log(
    `\nImages saved to: ${imageFolder}`
  );

  console.log(
    "========================================"
  );
}

main().catch(error => {
  console.error(
    "\nERROR:",
    error.message
  );

  process.exit(1);
});