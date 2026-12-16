export function normalizeJobSlug(value) {
  return (value || "")
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export function toJobSlug(title) {
  return (title || "")
    .toString()
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase();
}

export const FRENCH_TELECALLER_JOB = {
  _id: "default-french-telecaller-executive",
  title: "French Telecaller Executive",
  company: "Crossover Fintech Support",
  location: "Noida (On-Site)",
  compensation: "Based on French Fluency & Experience",
  duration: "Full-Time",
  type: "job",
  category: "Customer Support",
  isActive: true,
  createdAt: "2026-12-16T00:00:00.000Z",
  updatedAt: "2026-12-16T00:00:00.000Z",
  description:
    "We are looking for a dedicated French Telecaller Executive at our D-22, Sector 3, Noida office to manage voice communication in the French language. You will handle inbound and outbound customer calls, present services clearly in French and English, log CRM follow-ups, and support our international business support operations.",
  responsibilities: [
    "Handle inbound and outbound customer calls fluently in the French language",
    "Present company services clearly and resolve client inquiries with professionalism",
    "Conduct structured voice follow-ups and qualify prospect requirements",
    "Record daily call outcomes, customer feedback, and follow-up schedules in the CRM",
    "Coordinate closely with internal operations and support leads to maintain quality benchmarks",
  ],
  requirements: [
    "Strong spoken and written fluency in French along with working proficiency in English",
    "Clear telephone etiquette, active listening, and confident communication skills",
    "Basic computer proficiency including CRM tools and MS Office / Google Workspace",
    "Prior telecalling or voice support experience is an advantage; freshers fluent in French may also apply",
    "Ability to work on-site from our Sector 3, Noida office",
  ],
  skills: [
    "French Language Fluency",
    "Inbound & Outbound Telecalling",
    "Customer Support",
    "CRM Logging & Follow-ups",
    "Voice Process Communication",
  ],
  benefits: [
    "Structured voice-process and domain onboarding",
    "Collaborative on-site office environment at D-22, Sector 3, Noida",
    "Career growth across bilingual customer support operations",
    "Performance-aligned growth opportunities",
  ],
};

export const DEFAULT_CAREER_LISTINGS = [FRENCH_TELECALLER_JOB];

export function mergeJobListings(apiJobs = []) {
  const safeApiJobs = Array.isArray(apiJobs) ? apiJobs : [];
  const seen = new Set(
    safeApiJobs.map((job) => normalizeJobSlug(job?.title)).filter(Boolean),
  );

  const merged = [...safeApiJobs];
  for (const fallback of DEFAULT_CAREER_LISTINGS) {
    const key = normalizeJobSlug(fallback.title);
    if (key && !seen.has(key)) {
      seen.add(key);
      merged.push(fallback);
    }
  }
  return merged;
}

export function findFallbackJobBySlug(rawSlug) {
  const decoded = decodeURIComponent(rawSlug || "");
  const normalizedTarget = normalizeJobSlug(decoded);
  if (!normalizedTarget) return null;

  return (
    DEFAULT_CAREER_LISTINGS.find(
      (job) => normalizeJobSlug(job.title) === normalizedTarget,
    ) || null
  );
}

export function matchesJobKeyword(job, keyword = "") {
  const clean = (keyword || "").trim().toLowerCase();
  if (!clean || clean === "all") return true;

  const haystack = [
    job?.title,
    job?.category,
    job?.company,
    job?.location,
    job?.description,
    ...(job?.skills || []),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(clean);
}

export function filterFallbackJobs(keyword = "") {
  return DEFAULT_CAREER_LISTINGS.filter((job) => matchesJobKeyword(job, keyword));
}
