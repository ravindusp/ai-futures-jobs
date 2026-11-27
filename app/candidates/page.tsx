import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { listCandidates } from "@/lib/jobs";

export default async function CandidatesPage({ searchParams }: PageProps<"/candidates">) {
  const { q } = (await searchParams) as { q?: string };
  const rows = await listCandidates(q?.trim());
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Candidates</h1>
        <p className="text-sm text-muted-foreground">{rows.length} candidates. Search looks at names and headlines only, not the CVs.</p>
      </div>
      <form className="flex gap-2">
        <Input name="q" defaultValue={q} placeholder='Search e.g. "QA" or "Data Analyst"' />
        <Button type="submit" variant="secondary">Search</Button>
      </form>
      <div className="rounded-lg border bg-background">
        <Table>
          <TableHeader>
            <TableRow><TableHead>Name</TableHead><TableHead>Headline</TableHead><TableHead className="hidden sm:table-cell">Location</TableHead><TableHead className="text-right">Applications</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && <TableRow><TableCell colSpan={4} className="py-8 text-center text-muted-foreground">No candidates match.</TableCell></TableRow>}
            {rows.map((c) => (
              <TableRow key={c.id}>
                <TableCell><Link href={`/candidates/${c.id}`} className="font-medium hover:underline">{c.name}</Link></TableCell>
                <TableCell className="text-muted-foreground">{c.headline}</TableCell>
                <TableCell className="hidden sm:table-cell text-muted-foreground">{c.location}</TableCell>
                <TableCell className="text-right">{c.applications}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
