import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const assets = path.join(
  "C:",
  "Users",
  "medom",
  ".cursor",
  "projects",
  "c-Minee-Projects-AhmedRamzy-Law",
  "assets",
);
const branding = path.join(root, "public", "images", "branding");
const heroDir = path.join(root, "public", "images", "hero");
const aboutDir = path.join(root, "public", "images", "about");
const servicesDir = path.join(root, "public", "images", "services");
const appDir = path.join(root, "src", "app");

const logoPath = path.join(
  assets,
  "WhatsApp_Image_2026-12-01_at_7.01.30_AM-052b0fe2-4090-4828-9726-7bf35df9e8dd.jpg",
);

async function ensureDirs() {
  await Promise.all(
    [branding, heroDir, aboutDir, servicesDir, appDir].map((dir) =>
      mkdir(dir, { recursive: true }),
    ),
  );
}

function knockOutWhite(data) {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    if (min > 236 && max - min < 18) {
      data[i + 3] = 0;
    } else if (min > 214 && max - min < 22) {
      data[i + 3] = Math.max(0, Math.round(((236 - min) / 22) * 255));
    }
  }
  return data;
}

async function transparentPng(input, width) {
  const pipeline = sharp(input).ensureAlpha();
  const resized = width ? pipeline.resize({ width, withoutEnlargement: true }) : pipeline;
  const { data, info } = await resized.raw().toBuffer({ resolveWithObject: true });
  knockOutWhite(data);
  return sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  }).png();
}

async function cropEmblem(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const limit = Math.floor(info.height * 0.6);
  let minX = info.width;
  let minY = limit;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < limit; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      const alpha = data[(y * info.width + x) * 4 + 3];
      if (alpha > 18) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const pad = 18;
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const width = Math.min(info.width - left, maxX - minX + 1 + pad * 2);
  const height = Math.min(info.height - top, maxY - minY + 1 + pad * 2);

  return sharp(input).extract({ left, top, width, height }).png().toBuffer();
}

async function writePhoto(input, output, width) {
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);
}

await ensureDirs();

const transparentLogo = await (await transparentPng(logoPath, 1400)).png().toBuffer();
const emblemBuffer = await cropEmblem(transparentLogo);

await sharp(transparentLogo).png().toFile(path.join(branding, "logo.png"));
await sharp(emblemBuffer).png().toFile(path.join(branding, "emblem.png"));
await sharp(emblemBuffer)
  .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(appDir, "icon.png"));
await sharp(emblemBuffer)
  .resize(192, 192, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(root, "public", "favicon.png"));

const ogLogo = await sharp(await (await transparentPng(logoPath, 900)).png().toBuffer())
  .resize({ height: 500, fit: "inside", withoutEnlargement: true })
  .png()
  .toBuffer();
await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 3,
    background: "#F5F2ED",
  },
})
  .composite([{ input: ogLogo, gravity: "centre" }])
  .jpeg({ quality: 86 })
  .toFile(path.join(branding, "og.jpg"));

await writePhoto(path.join(assets, "hero-scales.jpg"), path.join(heroDir, "library.webp"), 1600);
await writePhoto(path.join(assets, "about-review.jpg"), path.join(aboutDir, "consultation.webp"), 1600);

const services = [
  "consultation",
  "civil",
  "criminal",
  "family",
  "corporate",
  "contracts",
  "arbitration",
  "labor",
];

for (const name of services) {
  await writePhoto(
    path.join(assets, `svc-${name}.jpg`),
    path.join(servicesDir, `${name}.webp`),
    1400,
  );
}

console.log("Images optimized.");
