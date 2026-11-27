import Link from "next/link";
import { MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatDate, JOB_TYPES, listJobs, salary } from "@/lib/jobs";

export default async function JobsPage({ searchParams }: PageProps<"/">) {
  const f = (await searchParams) as { q?: string; location?: string; type?: string };
  const rows = await listJobs({ q: f.q?.trim(), location: f.location?.trim(), type: f.type });
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Jobs</h1>
        <p className="text-sm text-muted-foreground">{rows.length} open roles. Filters match exact keywords only.</p>
      </div>
      <form className="grid gap-2 sm:grid-cols-[1fr_180px_160px_auto]">
        <Input name="q" defaultValue={f.q} placeholder="Keyword (title, company, description)" />
        <Input name="location" defaultValue={f.location} placeholder="Location" />
        <select name="type" defaultValue={f.type ?? ""} className="h-9 rounded-md border bg-background px-3 text-sm">
          <option value="">Any type</option>
          {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
        <Button type="submit">Filter</Button>
      </form>
      <div className="grid gap-3">
        {rows.map((j) => (
          <Link key={j.id} href={`/jobs/${j.id}`}>
            <Card className="transition hover:shadow-md">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <CardTitle>{j.title}</CardTitle>
                    <CardDescription>{j.company}</CardDescription>
                  </div>
                  <Badge variant="secondary">{j.type}</Badge>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="size-3.5" />{j.location}</span>
                  <span>{salary(j.salaryMin, j.salaryMax)}</span>
                  <span className="flex items-center gap-1"><Users className="size-3.5" />{j.applicants} applicants</span>
                  <span>Posted {formatDate(j.postedAt)}</span>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
