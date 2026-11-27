import Link from "next/link";
import { notFound } from "next/navigation";
import { SummarizeCv } from "@/components/app/summarize-cv";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, getCandidate } from "@/lib/jobs";

export default async function CandidatePage({ params }: PageProps<"/candidates/[id]">) {
  const { id } = await params;
  const data = await getCandidate(Number(id));
  if (!data) notFound();
  const { candidate: c, applied } = data;

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0 space-y-4">
        <Link href="/candidates" className="text-sm text-muted-foreground hover:underline">← Candidates</Link>
        <div>
          <h1 className="text-2xl font-semibold">{c.name}</h1>
          <p className="text-sm text-muted-foreground">{c.headline} · {c.location} · {c.email} · {c.phone}</p>
        </div>
        <article className="rounded-sm border bg-white p-6 text-sm leading-relaxed text-zinc-900 shadow-sm sm:p-10">
          <div className="whitespace-pre-wrap break-words">{c.cvText}</div>
        </article>
      </div>
      <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
        <SummarizeCv id={c.id} />
        <Card>
          <CardHeader><CardTitle className="text-base">Applications</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {applied.length === 0 && <p className="text-muted-foreground">None yet.</p>}
            {applied.map((a) => (
              <div key={a.id} className="flex items-start justify-between gap-2">
                <div>
                  <Link href={`/jobs/${a.jobId}`} className="font-medium hover:underline">{a.title}</Link>
                  <div className="text-xs text-muted-foreground">{a.company} · {formatDate(a.appliedAt)}</div>
                </div>
                <Badge variant="outline">{a.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
