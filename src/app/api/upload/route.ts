import { NextResponse } from "next/server";
import sharp from "sharp";
import { isAdminRequest } from "@/lib/admin-guard";
import { saveImage } from "@/lib/storage";

// Vercel rejects request bodies above 4.5 MB, so cap one compressed image at 4 MB.
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

// WebP files start with "RIFF....WEBP"
function isWebp(buf: Buffer): boolean {
  return (
    buf.length > 12 &&
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  );
}

// JPEG files start with the SOI marker FF D8 FF
function isJpeg(buf: Buffer): boolean {
  return buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
}

export async function POST(request: Request) {
  // Defense in depth: the proxy also checks, but the route must never trust it alone.
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }
  // Cheap early rejection before the body is buffered (multipart overhead is small).
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_UPLOAD_BYTES + 64 * 1024) {
    return NextResponse.json({ error: "File troppo grande (max 4 MB)" }, { status: 413 });
  }
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Nessun file ricevuto" }, { status: 400 });
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "File troppo grande (max 4 MB)" }, { status: 413 });
  }
  let buffer: Buffer = Buffer.from(await file.arrayBuffer());
  if (isJpeg(buffer)) {
    // Fallback for browsers that cannot encode WebP client-side (Safari/iOS).
    try {
      buffer = await sharp(buffer).webp({ quality: 82 }).toBuffer();
    } catch (e) {
      console.error("[upload] JPEG to WebP conversion failed", e);
      return NextResponse.json({ error: "Immagine non valida" }, { status: 415 });
    }
  } else if (!isWebp(buffer)) {
    return NextResponse.json({ error: "Formato immagine non supportato" }, { status: 415 });
  }
  try {
    // The stored name is always server-generated; the client filename is never used.
    const { url } = await saveImage(buffer);
    return NextResponse.json({ url });
  } catch (e) {
    console.error("[upload] storage failure", e);
    return NextResponse.json({ error: "Salvataggio non riuscito, riprova" }, { status: 500 });
  }
}
