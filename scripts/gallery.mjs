// Generates the images the site shows, named by content hash so browsers can
// keep them for good. Runs before every dev server and build.
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";

const PORTRAIT = "https://github.com/AaronMinhas.png?size=400";

const manifest = {};
await mkdir("public/images/gallery", { recursive: true });
await mkdir("src/generated", { recursive: true });

async function save(name, data, extension) {
  const hash = createHash("sha256").update(data).digest("hex").slice(0, 16);
  const path = `/images/gallery/${name}.${hash}.${extension}`;
  await writeFile("public" + path, data);
  return path;
}

// Project galleries. The originals stay available for the full-size links.
async function project(file) {
  const src = "/images/projects/" + file;
  const original = await readFile("public" + src);
  const vector = file.endsWith(".svg");
  const { data, info } = vector
    ? { data: original, info: await sharp(original).metadata() }
    : await sharp(original)
        .rotate()
        .resize({ width: 1344, withoutEnlargement: true })
        .avif({ quality: file.endsWith(".png") ? 70 : 55, effort: 5 })
        .toBuffer({ resolveWithObject: true });
  const preview = await save(parse(file).name, data, vector ? "svg" : "avif");
  manifest[src] = { preview, ratio: info.width / info.height };
}

// Recommendation screenshots: a small copy for the hover card.
async function thumbnail(file) {
  const src = "/images/software/" + file;
  const { width, height } = await sharp("public" + src).metadata();
  const data = await sharp("public" + src)
    .resize({ width: 640 })
    .webp({ quality: 78 })
    .toBuffer();
  const thumb = await save(parse(file).name + "-thumb", data, "webp");
  manifest[src] = { thumb, ratio: width / height };
}

// The current GitHub profile picture, copied so visitors never wait on
// another site. If GitHub is unreachable the page links to it directly.
async function portrait() {
  try {
    const response = await fetch(PORTRAIT, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await sharp(Buffer.from(await response.arrayBuffer()))
      .resize({ width: 400 })
      .webp({ quality: 82 })
      .toBuffer();
    manifest[PORTRAIT] = { thumb: await save("portrait", data, "webp"), ratio: 1 };
  } catch (error) {
    console.warn(`[gallery] using the GitHub portrait directly: ${error.message}`);
  }
}

const images = async (folder, pattern) =>
  (await readdir("public/images/" + folder)).filter((file) => pattern.test(file));

await Promise.all([
  ...(await images("projects", /\.(png|jpe?g|webp|svg)$/i)).map(project),
  ...(await images("software", /\.webp$/i)).map(thumbnail),
  portrait(),
]);

await writeFile("src/generated/gallery.json", JSON.stringify(manifest, null, 2));
