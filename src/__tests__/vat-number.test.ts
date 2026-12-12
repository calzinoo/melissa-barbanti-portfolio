import { describe, expect, it } from "vitest";
import { isValidItalianVat, normalizeVatNumber, saveProfile } from "@/lib/settings";
import { profileSettings } from "@/db/schema";
import { createTestDb } from "./helpers/test-db";

describe("Italian VAT number (Partita IVA)", () => {
  it("normalizes spaces and the IT prefix", () => {
    expect(normalizeVatNumber(" IT 0774 3210 966 ")).toBe("07743210966");
    expect(normalizeVatNumber("   ")).toBeNull();
    expect(normalizeVatNumber(null)).toBeNull();
  });

  it("checks length, digits and check digit", () => {
    expect(isValidItalianVat("00743110157")).toBe(true);
    expect(isValidItalianVat("00743110158")).toBe(false);
    expect(isValidItalianVat("0074311015")).toBe(false);
    expect(isValidItalianVat("0074311015A")).toBe(false);
  });

  it("saveProfile stores a valid VAT and rejects an invalid one", async () => {
    const db = await createTestDb();
    const bad = await saveProfile(db, { vatNumber: "12345" });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.errors.vatNumber).toBeDefined();

    const good = await saveProfile(db, { vatNumber: "IT00743110157" });
    expect(good.ok).toBe(true);
    const [row] = await db.select().from(profileSettings);
    expect(row.vatNumber).toBe("00743110157");
  });
});
