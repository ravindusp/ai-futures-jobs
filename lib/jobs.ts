import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db, schema } from "@/lib/db";

const { jobs, candidates, applications } = schema;

export { JOB_TYPES, STATUSES } from "@/lib/job-constants";

export const salary = (min: number | null, max: number | null) =>
  min == null ? "Negotiable" : max && max !== min ? `Rs. ${(min / 1000).toFixed(0)}k – ${(max / 1000).toFixed(0)}k` : `Rs. ${(min / 1000).toFixed(0)}k`;
export const formatDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Keyword filters only. "QA" won't find someone who wrote "software testing". */
export async function listJobs(f: { q?: string; location?: string; type?: string }) {
  const where = and(
    f.q ? or(ilike(jobs.title, `%${f.q}%`), ilike(jobs.company, `%${f.q}%`), ilike(jobs.description, `%${f.q}%`)) : undefined,
    f.location ? ilike(jobs.location, `%${f.location}%`) : undefined,
    f.type ? eq(jobs.type, f.type) : undefined
  );
  return db
    .select({
      id: jobs.id, title: jobs.title, company: jobs.company, location: jobs.location, type: jobs.type,
      salaryMin: jobs.salaryMin, salaryMax: jobs.salaryMax, postedAt: jobs.postedAt,
      applicants: sql<number>`(select count(*)::int from ${applications} a where a.job_id = ${jobs.id})`,
    })
    .from(jobs)
    .where(where)
    .orderBy(desc(jobs.postedAt));
}

export async function getJob(id: number) {
  const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
  if (!job) return null;
  const applicants = await db
    .select({ id: applications.id, status: applications.status, appliedAt: applications.appliedAt, candidateId: candidates.id, name: candidates.name, headline: candidates.headline })
    .from(applications)
    .innerJoin(candidates, eq(candidates.id, applications.candidateId))
    .where(eq(applications.jobId, id))
    .orderBy(asc(applications.appliedAt));
  return { job, applicants };
}

export async function listCandidates(q?: string) {
  return db
    .select({
      id: candidates.id, name: candidates.name, headline: candidates.headline, location: candidates.location,
      applications: sql<number>`(select count(*)::int from ${applications} a where a.candidate_id = ${candidates.id})`,
    })
    .from(candidates)
    .where(q ? or(ilike(candidates.name, `%${q}%`), ilike(candidates.headline, `%${q}%`)) : undefined)
    .orderBy(asc(candidates.name));
}

export async function getCandidate(id: number) {
  const [candidate] = await db.select().from(candidates).where(eq(candidates.id, id));
  if (!candidate) return null;
  const applied = await db
    .select({ id: applications.id, status: applications.status, appliedAt: applications.appliedAt, jobId: jobs.id, title: jobs.title, company: jobs.company })
    .from(applications)
    .innerJoin(jobs, eq(jobs.id, applications.jobId))
    .where(eq(applications.candidateId, id))
    .orderBy(desc(applications.appliedAt));
  return { candidate, applied };
}

export async function allCandidateNames() {
  return db.select({ id: candidates.id, name: candidates.name, headline: candidates.headline }).from(candidates).orderBy(asc(candidates.name));
}
