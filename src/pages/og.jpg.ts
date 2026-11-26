// Social-sharing image: the hero photo cropped to 1200×630.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { resolve } from 'node:path';

// Resolved from the project root (where `npm run build` is run).
const source = resolve(process.cwd(), 'photos/01-hero-cottage-from-courtyard.png');

export const GET: APIRoute = async () => {
  const meta = await sharp(source).metadata();
  const width = meta.width!;
  const height = Math.round((width * 630) / 1200);
  // Crop band chosen to keep the cottage gable and front door in frame.
  const top = Math.min(Math.round(meta.height! * 0.22), meta.height! - height);
  const jpg = await sharp(source)
    .extract({ left: 0, top, width, height })
    .resize(1200, 630)
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
