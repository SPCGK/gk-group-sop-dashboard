"use client";
import { useAdminEngine } from "@/components/app-provider";
import { GanttChart } from "@/components/gantt-chart";
import { Card, PageTitle } from "@/components/ui";
import { useReschedule } from "@/components/admin/use-reschedule";

export default function AdminGanttPage() {
  const eng = useAdminEngine();
  const onReschedule = useReschedule();
  if (!eng) return null;
  const { result, input } = eng;
  return (
    <>
      <PageTitle title="Gantt Chart" description="Drag & drop bar untuk memindah atau menukar jadwal SOP. Ketuk SOP untuk membuka detail dan tautan edit." />
      <Card>
        <GanttChart tasks={result.tasks} organizations={input.organizations} holidays={input.holidays} projectStart={input.settings.project.start} projectEnd={input.settings.project.end} today={input.today} adminLinks onReschedule={onReschedule} />
      </Card>
    </>
  );
}
