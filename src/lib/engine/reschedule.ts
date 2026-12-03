// Drag & drop di Gantt Chart: hitung jadwal baru (dipakai panel admin).

import { addDays, isValidIsoDate } from "./dates";
import { isWorkingDay, mandays, workdayAdd, type HolidaySet } from "./workdays";

export interface Schedule {
  start_date: string | null;
  end_date: string | null;
  remark: string | null;
}

/**
 * Geser jadwal `days` hari kalender. Start dipindah ke hari kerja terdekat (ke arah geser),
 * lalu End dihitung ulang agar Mandays (hari kerja) tetap sama.
 */
export function moveSchedule(start: string, end: string, days: number, holidays: HolidaySet): { start: string; end: string } | null {
  if (!isValidIsoDate(start) || !isValidIsoDate(end) || !Number.isInteger(days)) return null;
  const md = mandays(start, end, holidays);
  let s = addDays(start, days);
  const step = days < 0 ? -1 : 1;
  for (let i = 0; i < 30 && !isWorkingDay(s, holidays); i++) s = addDays(s, step);
  if (md === null || md < 0) return { start: s, end: addDays(end, days) };
  const e = workdayAdd(s, md, holidays);
  return e ? { start: s, end: e } : null;
}

const BATCH = /^Batch \d+/;

/** Label "Batch N" di awal Remark ikut ditukar; sisa Remark tetap milik SOP masing-masing. */
function withBatchOf(remark: string | null, from: string | null): string | null {
  const label = from?.match(BATCH)?.[0];
  if (!label) return remark;
  const rest = (remark ?? "").replace(BATCH, "").replace(/^\s*·\s*/, "").trim();
  return rest ? `${label} · ${rest}` : label;
}

/** Tukar jadwal dua SOP (Start, End, dan label Batch di Remark). */
export function swapSchedules(a: Schedule, b: Schedule): [Schedule, Schedule] {
  return [
    { start_date: b.start_date, end_date: b.end_date, remark: withBatchOf(a.remark, b.remark) },
    { start_date: a.start_date, end_date: a.end_date, remark: withBatchOf(b.remark, a.remark) },
  ];
}
