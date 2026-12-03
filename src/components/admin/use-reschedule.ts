"use client";
import { useCallback } from "react";
import { useApp } from "../app-provider";
import type { RescheduleHandler } from "../gantt-chart";

/** Simpan perubahan jadwal dari drag & drop Gantt lewat updateSop (tercatat di Audit Log). */
export function useReschedule(): RescheduleHandler {
  const { call } = useApp();
  return useCallback<RescheduleHandler>(
    async (changes) => {
      for (let i = 0; i < changes.length; i++) {
        const { task: t, start_date, end_date, remark } = changes[i];
        const r = await call(
          "updateSop",
          {
            id: t.id,
            organization_id: t.organization_id,
            sop_name: t.sop_name,
            task_type: t.task_type ?? "",
            document_classification: t.document_classification ?? "",
            critical: t.critical,
            start_date: start_date ?? "",
            end_date: end_date ?? "",
            remark: remark ?? "",
          },
          { refresh: i === changes.length - 1 },
        );
        if (!r.ok) {
          const detail = r.errors ? Object.values(r.errors).join(" ") : "";
          return { ok: false, message: `${t.task_number}: ${detail || r.message || "Gagal menyimpan."}${i > 0 ? " (perubahan sebelumnya sudah tersimpan)" : ""}` };
        }
      }
      return { ok: true };
    },
    [call],
  );
}
