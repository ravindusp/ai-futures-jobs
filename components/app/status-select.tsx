"use client";

import { useTransition } from "react";
import { setStatus } from "@/app/actions";
import { STATUSES } from "@/lib/job-constants";

export function StatusSelect({ applicationId, jobId, status }: { applicationId: number; jobId: number; status: string }) {
  const [pending, start] = useTransition();
  return (
    <select
      defaultValue={status}
      disabled={pending}
      onChange={(e) => start(() => setStatus(applicationId, jobId, e.target.value))}
      className="h-8 rounded-md border bg-background px-2 text-sm"
    >
      {STATUSES.map((s) => <option key={s}>{s}</option>)}
    </select>
  );
}
