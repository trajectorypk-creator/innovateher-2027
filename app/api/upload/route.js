import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BYTES = 6 * 1024 * 1024; // 6MB

export async function POST(req) {
  try {
    const { dataUrl } = await req.json();
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      return NextResponse.json({ error: 'Invalid image payload' }, { status: 400 });
    }
    const match = dataUrl.match(/^data:image\/(png|jpe?g|webp|gif);base64,(.+)$/i);
    if (!match) return NextResponse.json({ error: 'Unsupported image type' }, { status: 400 });

    const buf = Buffer.from(match[2], 'base64');
    if (buf.length > MAX_BYTES) {
      return NextResponse.json({ error: 'Image too large (max 6MB)' }, { status: 413 });
    }

    let ext = match[1].toLowerCase();
    if (ext === 'jpeg') ext = 'jpg';
    if (ext === 'webp') ext = 'webp';

    const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const dir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), buf);

    return NextResponse.json({ url: `/uploads/${name}` });
  } catch (err) {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
