"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/lib/db";

export async function postJob(formData: FormData) {
  const num = (k: string) => (formData.get(k) ? Number(formData.get(k)) : null);
  const [job] = await db
    .insert(schema.jobs)
    .values({
      title: String(formData.get("title") ?? "").trim() || "Untitled role",
      company: String(formData.get("company") ?? "").trim() || "Unknown company",
      location: String(formData.get("location") ?? "").trim() || "Colombo",
      type: String(formData.get("type") ?? "Full-time"),
      salaryMin: num("salaryMin"),
      salaryMax: num("salaryMax"),
      description: String(formData.get("description") ?? "").trim(),
    })
    .returning();
  revalidatePath("/");
  redirect(`/jobs/${job.id}`);
}

export async function addApplication(formData: FormData) {
  const jobId = Number(formData.get("jobId"));
  const candidateId = Number(formData.get("candidateId"));
  if (!jobId || !candidateId) return;
  await db.insert(schema.applications).values({ jobId, candidateId });
  revalidatePath(`/jobs/${jobId}`);
}

export async function setStatus(applicationId: number, jobId: number, status: string) {
  await db.update(schema.applications).set({ status }).where(eq(schema.applications.id, applicationId));
  revalidatePath(`/jobs/${jobId}`);
}
