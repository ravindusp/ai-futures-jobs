import { postJob } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { JOB_TYPES } from "@/lib/jobs";

export default function NewJobPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Post a job</h1>
        <p className="text-sm text-muted-foreground">Clients usually just paste a messy description. Someone has to fill in every field by hand.</p>
      </div>
      <Card>
        <CardContent>
          <form action={postJob} className="space-y-3">
            <Input name="title" placeholder="Job title" required />
            <Input name="company" placeholder="Company" required />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input name="location" placeholder="Location" />
              <select name="type" className="h-9 rounded-md border bg-background px-3 text-sm">
                {JOB_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
              <Input name="salaryMin" type="number" placeholder="Salary min (LKR)" />
              <Input name="salaryMax" type="number" placeholder="Salary max (LKR)" />
            </div>
            <Textarea name="description" rows={10} placeholder="Paste the job description…" required />
            <Button type="submit">Post job</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
