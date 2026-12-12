// Decodes every *.b64 text file in public/images/ and public/maps/ into its
// real file (e.g. hero.webp.b64 -> hero.webp, plan.pdf.b64 -> plan.pdf)
// before build. Only the .b64 sources are committed; decoded files are
// git-ignored (see .gitignore).
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
let total = 0;
for (const sub of ["images", "maps"]) {
  const dir = path.join(root, sub);
  let entries = [];
  try {
    entries = (await readdir(dir)).filter((f) => f.endsWith(".b64")).sort();
  } catch {
    continue;
  }
  if (!entries.length) continue;
  await mkdir(dir, { recursive: true });
  for (const file of entries) {
    const b64 = (await readFile(path.join(dir, file), "utf8")).trim();
    const buf = Buffer.from(b64, "base64");
    await writeFile(path.join(dir, file.slice(0, -4)), buf);
    console.log(`decode-images: ${sub}/${file} -> ${sub}/${file.slice(0, -4)} (${buf.length} bytes)`);
    total += 1;
  }
}
if (!total) console.log("decode-images: no .b64 files found");
