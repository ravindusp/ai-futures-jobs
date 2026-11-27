import Link from "next/link";
import { notFound } from "next/navigation";
import { addApplication } from "@/app/actions";
import { StatusSelect } from "@/components/app/status-select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { allCandidateNames, formatDate, getJob, salary } from "@/lib/jobs";

export default async function JobPage({ params }: PageProps<"/jobs/[id]">) {
  const { id } = await params;
  const data = await getJob(Number(id));
  if (!data) notFound();
  const { job, applicants } = data;
  const everyone = await allCandidateNames();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link href="/" className="text-sm text-muted-foreground hover:underline">← All jobs</Link>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold">{job.title}</h1>
          <Badge variant="secondary">{job.type}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          {job.company} · {job.location} · {salary(job.salaryMin, job.salaryMax)} · Posted {formatDate(job.postedAt)}
        </p>
      </div>
      <Card>
        <CardContent>
          <div className="whitespace-pre-wrap text-sm leading-relaxed">{job.description}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-base">Applicants ({applicants.length})</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow><TableHead>Candidate</TableHead><TableHead className="hidden sm:table-cell">Applied</TableHead><TableHead className="text-right">Status</TableHead></TableRow>
            </TableHeader>
            <TableBody>
              {applicants.length === 0 && (
                <TableRow><TableCell colSpan={3} className="text-center text-muted-foreground">No applicants yet.</TableCell></TableRow>
              )}
              {applicants.map((a) => (
                <TableRow key={a.id}>
                  <TableCell>
                    <Link href={`/candidates/${a.candidateId}`} className="font-medium hover:underline">{a.name}</Link>
                    <div className="text-xs text-muted-foreground">{a.headline}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">{formatDate(a.appliedAt)}</TableCell>
                  <TableCell className="text-right"><StatusSelect applicationId={a.id} jobId={job.id} status={a.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <form action={addApplication} className="flex gap-2">
            <input type="hidden" name="jobId" value={job.id} />
            <select name="candidateId" required className="h-9 min-w-0 flex-1 rounded-md border bg-background px-3 text-sm">
              <option value="">Add a candidate to this job…</option>
              {everyone.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.headline}</option>)}
            </select>
            <Button type="submit" variant="secondary">Add</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
