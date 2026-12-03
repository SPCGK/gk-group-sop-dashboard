import { describe, expect, it } from "vitest";
import { buildHolidaySet, mandays, moveSchedule, swapSchedules } from "@/lib/engine";
import { holidays } from "./helpers";

const H = buildHolidaySet(holidays());

describe("Drag & drop Gantt", () => {
  it("move keeps Mandays and lands on a working day", () => {
    const r = moveSchedule("2027-01-06", "2027-02-10", 3, H)!; // Wed → Sat → next Mon
    expect(r.start).toBe("2027-01-11");
    expect(mandays(r.start, r.end, H)).toBe(mandays("2027-01-06", "2027-02-10", H));
  });
  it("move backwards snaps to the previous working day", () => {
    expect(moveSchedule("2027-01-11", "2027-02-15", -1, H)!.start).toBe("2027-01-08");
  });
  it("swap exchanges dates and the Batch label only", () => {
    const [a, b] = swapSchedules(
      { start_date: "2027-01-06", end_date: "2027-02-10", remark: "Batch 1 · catatan A" },
      { start_date: "2027-03-24", end_date: "2027-04-29", remark: "Batch 3" },
    );
    expect(a).toEqual({ start_date: "2027-03-24", end_date: "2027-04-29", remark: "Batch 3 · catatan A" });
    expect(b).toEqual({ start_date: "2027-01-06", end_date: "2027-02-10", remark: "Batch 1" });
  });
  it("swap without batch labels keeps remarks", () => {
    const [a, b] = swapSchedules({ start_date: "2027-01-06", end_date: "2027-01-20", remark: "x" }, { start_date: null, end_date: null, remark: null });
    expect(a.remark).toBe("x");
    expect(b).toEqual({ start_date: "2027-01-06", end_date: "2027-01-20", remark: null });
  });
  it("invalid input → null", () => expect(moveSchedule("bad", "2027-01-01", 1, H)).toBeNull());
});
