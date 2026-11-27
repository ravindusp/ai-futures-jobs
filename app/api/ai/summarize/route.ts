import { ask } from "@/lib/ai";
import { aiError, aiJson } from "@/lib/ai-response";
import { getCandidate } from "@/lib/jobs";
import { CV_SUMMARY_SYSTEM } from "@/lib/prompts";

/**
 * 👋 START HERE. The app's only AI feature right now.
 * It reads ONE CV and returns plain text.
 * It can't match candidates to jobs, rank applicants, or spot duplicates… yet.
 */
export async function POST(req: Request) {
  try {
    const { id } = (await req.json()) as { id: number };
    const data = await getCandidate(id);
    if (!data) return Response.json({ error: "Candidate not found" }, { status: 404 });

    const { text, usage } = await ask(CV_SUMMARY_SYSTEM, data.candidate.cvText, { route: "summarize-cv" });
    return aiJson({ text }, usage);
  } catch (err) {
    return aiError(err);
  }
}
