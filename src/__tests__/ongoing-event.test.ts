import { describe, expect, it } from "vitest";
import { ONGOING_END, formatDateRange, isOngoing } from "@/lib/format";
import { validateEvent } from "@/lib/validation";

const base = { title: "Mostra", summary: "S", description: "D", startDate: "2026-12-18" };

describe("ongoing events", () => {
  it("formats an ongoing event as 'start – in corso'", () => {
    expect(formatDateRange("2026-12-18", ONGOING_END)).toBe("18 dic 2026 – in corso");
    expect(isOngoing(ONGOING_END)).toBe(true);
    expect(isOngoing("2027-01-10")).toBe(false);
    expect(isOngoing(null)).toBe(false);
  });

  it("keeps the existing formats for real end dates", () => {
    expect(formatDateRange("2026-12-18", "2027-01-10")).toBe("18 dic 2026 – 10 gen 2027");
    expect(formatDateRange("2026-12-18", null)).toBe("18 dic 2026");
  });

  it("validation accepts 'ongoing' as end date and still rejects junk", () => {
    const ok = validateEvent({ ...base, endDate: ONGOING_END });
    expect(ok.ok).toBe(true);
    if (ok.ok) expect(ok.data.endDate).toBe(ONGOING_END);

    const bad = validateEvent({ ...base, endDate: "presto" });
    expect(bad.ok).toBe(false);
  });
});
