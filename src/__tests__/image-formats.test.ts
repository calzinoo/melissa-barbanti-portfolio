import { describe, expect, it } from "vitest";
import { IMAGE_ACCEPT, isHeicFile, isImageFile } from "@/lib/image-optimize";

const f = (name: string, type = "") => ({ name, type });

describe("upload image formats", () => {
  it("recognizes HEIC/HEIF by MIME type or extension", () => {
    expect(isHeicFile(f("IMG_0001.HEIC"))).toBe(true);
    expect(isHeicFile(f("foto.heif"))).toBe(true);
    expect(isHeicFile(f("foto", "image/heic"))).toBe(true);
    expect(isHeicFile(f("foto.jpg", "image/jpeg"))).toBe(false);
  });

  it("accepts HEIC even when the browser reports no MIME type (Windows)", () => {
    expect(isImageFile(f("IMG_0001.HEIC"))).toBe(true);
    expect(isImageFile(f("foto.png", "image/png"))).toBe(true);
    expect(isImageFile(f("documento.pdf", "application/pdf"))).toBe(false);
  });

  it("lists HEIC extensions in the file picker filter", () => {
    expect(IMAGE_ACCEPT).toContain(".heic");
    expect(IMAGE_ACCEPT).toContain(".heif");
  });
});
