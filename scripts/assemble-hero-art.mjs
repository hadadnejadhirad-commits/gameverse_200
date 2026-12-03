import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const assetRoot = resolve(root, "scripts", "assets");
const [head, middle, tail] = await Promise.all([
  readFile(resolve(assetRoot, "hirex-249-worlds.head.bin")),
  readFile(resolve(assetRoot, "hirex-249-worlds.mid.b64"), "utf8"),
  readFile(resolve(assetRoot, "hirex-249-worlds.tail.b64"), "utf8"),
]);

// The image is split into repository-safe chunks, then reassembled before Vite starts.
const remainingBytes = Buffer.from(
  middle.trim() + tail.trim(),
  "base64"
);
const image = Buffer.concat([head, remainingBytes]);

if (image.toString("ascii", 0, 4) !== "RIFF" ||
    image.toString("ascii", 8, 12) !== "WEBP") {
  throw new Error("HIREX hero image is not a valid WebP file.");
}

const declaredLength = image.readUInt32LE(4) + 8;
if (declaredLength !== image.length) {
  throw new Error(`HIREX hero WebP is incomplete: expected ${declaredLength} bytes, got ${image.length}.`);
}

const output = resolve(root, "public", "images", "hirex-249-worlds.webp");
await mkdir(dirname(output), { recursive: true });
await writeFile(output, image);
console.log(`Prepared HIREX hero image (${image.length.toLocaleString()} bytes).`);
