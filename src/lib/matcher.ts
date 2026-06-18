// A lightweight, fully client-side keyword-overlap scorer.
// It is not a real ATS engine — it approximates what most ATS keyword
// filters do at a basic level: check whether the resume contains the
// significant terms used in the job description.

const STOPWORDS = new Set([
  "a", "an", "the", "and", "or", "but", "if", "then", "else", "for", "to",
  "of", "in", "on", "at", "by", "with", "from", "as", "is", "are", "was",
  "were", "be", "been", "being", "this", "that", "these", "those", "it",
  "its", "we", "you", "your", "our", "they", "their", "will", "shall",
  "should", "would", "can", "could", "may", "might", "must", "have",
  "has", "had", "do", "does", "did", "not", "no", "so", "than", "such",
  "into", "about", "across", "per", "etc", "via", "within", "without",
  "including", "include", "includes", "etc.", "job", "role", "work",
  "working", "team", "teams", "candidate", "candidates", "experience",
  "experiences", "years", "year", "strong", "ability", "able", "looking",
  "responsibilities", "requirements", "preferred", "required", "plus",
  "skills", "skill", "knowledge", "understanding", "good", "excellent",
  "us", "company", "join", "opportunity", "etc", "new", "all", "any",
  "each", "other", "more", "most", "some", "who", "what", "when", "where",
  "why", "how", "also", "well", "ensure", "ensuring", "support",
  "supporting", "help", "helping",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+./#\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOPWORDS.has(t) && !/^\d+$/.test(t));
}

export interface MatchResult {
  score: number; // 0-100
  matched: string[];
  missing: string[];
  totalKeywords: number;
}

export function matchResumeToJob(resumeText: string, jobText: string): MatchResult {
  const jobTokens = tokenize(jobText);
  const resumeTokens = new Set(tokenize(resumeText));

  // Count frequency in the JD so the most-repeated (and therefore most
  // important) terms are what we report on, rather than every single
  // unique word.
  const freq = new Map<string, number>();
  for (const tok of jobTokens) {
    freq.set(tok, (freq.get(tok) ?? 0) + 1);
  }

  // Keep terms that show up more than once, or are notably long/technical
  // (likely a specific skill/tool name), to avoid drowning the result in
  // generic single-mention words.
  const candidates = Array.from(freq.entries())
    .filter(([word, count]) => count > 1 || word.length > 5)
    .sort((a, b) => b[1] - a[1])
    .map(([word]) => word);

  const keywords = candidates.slice(0, 40);

  const matched: string[] = [];
  const missing: string[] = [];

  for (const kw of keywords) {
    if (resumeTokens.has(kw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }

  const score =
    keywords.length === 0 ? 0 : Math.round((matched.length / keywords.length) * 100);

  return {
    score,
    matched,
    missing,
    totalKeywords: keywords.length,
  };
}
