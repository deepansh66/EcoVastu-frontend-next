// Decodes every *.b64 text file in public/images/ into its real image file
// (e.g. hero.webp.b64 -> hero.webp) before build. Only the .b64 sources are
// committed; decoded images are git-ignored (see .gitignore).
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
const entries = (await readdir(dir)).filter((f) => f.endsWith(".b64")).sort();
if (!entries.length) {
  console.log("decode-images: no .b64 files found in public/images/");
  process.exit(0);
}
for (const file of entries) {
  const b64 = (await readFile(path.join(dir, file), "utf8")).trim();
  const buf = Buffer.from(b64, "base64");
  await writeFile(path.join(dir, file.slice(0, -4)), buf);
  console.log(`decode-images: ${file} -> ${file.slice(0, -4)} (${buf.length} bytes)`);
}
