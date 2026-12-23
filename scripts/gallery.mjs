// Keep original project URLs available for the full-resolution links.
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";

const manifest = {};
await mkdir("public/images/gallery", { recursive: true });
await mkdir("src/generated", { recursive: true });

for (const file of await readdir("public/images/projects")) {
  if (!/\.(png|jpe?g|webp|svg)$/i.test(file)) continue;
  const src = "/images/projects/" + file;
  const original = await readFile("public" + src);
  const vector = file.endsWith(".svg");
  const { data, info } = vector
    ? { data: original, info: await sharp(original).metadata() }
    : await sharp(original)
        .rotate()
        .resize({ width: 1344, withoutEnlargement: true })
        .webp({ quality: file.endsWith(".png") ? 88 : 80 })
        .toBuffer({ resolveWithObject: true });

  const hash = createHash("sha256").update(data).digest("hex").slice(0, 16);
  const preview = "/images/gallery/" + parse(file).name + "." + hash + (vector ? ".svg" : ".webp");
  await writeFile("public" + preview, data);
  manifest[src] = { preview, ratio: info.width / info.height };
}

await writeFile("src/generated/gallery.json", JSON.stringify(manifest, null, 2));
