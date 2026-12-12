// Client-side only: resize to max 1920px and convert to WebP (quality 0.82).
export const MAX_DIMENSION = 1920;
export const WEBP_QUALITY = 0.82;
export const JPEG_FALLBACK_QUALITY = 0.92;

const HEIC_EXT = /\.(heic|heif)$/i;

/** HEIC/HEIF photos (iPhone): browsers on Windows often report an empty MIME type. */
export function isHeicFile(file: Pick<File, "name" | "type">): boolean {
  return /^image\/hei[cf]/i.test(file.type) || HEIC_EXT.test(file.name);
}

export function isImageFile(file: Pick<File, "name" | "type">): boolean {
  return file.type.startsWith("image/") || isHeicFile(file);
}

/** Value for <input accept>: HEIC is listed by extension for browsers that do not map it to image/*. */
export const IMAGE_ACCEPT = "image/*,.heic,.heif";

async function decodeHeic(file: File): Promise<ImageBitmap> {
  // Safari decodes HEIC natively; other browsers need libheif (WASM, ~3 MB),
  // which is only downloaded the first time a HEIC photo is chosen.
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    const { heicTo } = await import("heic-to/next");
    return heicTo({ blob: file, type: "bitmap" });
  }
}

async function decodeImage(file: File): Promise<ImageBitmap> {
  try {
    if (isHeicFile(file)) return await decodeHeic(file);
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(`Impossibile leggere «${file.name}»: formato non supportato o file danneggiato`);
  }
}

export async function optimizeToWebp(file: File): Promise<File> {
  const bitmap = await decodeImage(file);
  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas non disponibile");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const encode = (type: string, quality: number) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

  const baseName = file.name.replace(/\.[^.]+$/, "") || "immagine";
  const webp = await encode("image/webp", WEBP_QUALITY);
  if (webp?.type === "image/webp") {
    return new File([webp], `${baseName}.webp`, { type: "image/webp" });
  }
  // Safari (iOS/macOS) cannot encode WebP from a canvas and silently returns PNG.
  // Send a high-quality JPEG instead: the upload route converts it to WebP.
  const jpeg = await encode("image/jpeg", JPEG_FALLBACK_QUALITY);
  if (jpeg?.type !== "image/jpeg") throw new Error("Conversione dell'immagine non riuscita");
  return new File([jpeg], `${baseName}.jpg`, { type: "image/jpeg" });
}

export async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", await optimizeToWebp(file));
  const res = await fetch("/api/upload", { method: "POST", body });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error ?? "Caricamento non riuscito");
  return data.url;
}
