// Safe to import from client components (no database code here).
export const STATUSES = ["New", "Screening", "Interview", "Rejected", "Offered"] as const;
export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"] as const;
