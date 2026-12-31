// Case studies come only from the CMS database; there is no bundled copy.
// Used by server components (list, detail page, sitemap).

// CMS authors store flat fields; older records use `image` and `social`.
function toAuthor(author) {
  if (!author) return null;
  if (typeof author === "string") return { name: author, social: {} };
  return {
    ...author,
    name: author.name || "Renoweb Team",
    image: author.image || author.imageUrl || null,
    social: author.social || {
      linkedin: author.linkedin,
      twitter: author.x,
    },
  };
}

// The Realtime Database drops empty lists and objects, so put them back.
function toCaseStudy(id, entry) {
  const showcase = entry.beforeAfterShowcase;
  return {
    ...entry,
    id,
    challenges: entry.challenges || [],
    solutions: { ...entry.solutions, process: entry.solutions?.process || [] },
    beforeAfterShowcase: showcase && {
      before: showcase.before || {},
      after: showcase.after || {},
    },
    author: toAuthor(entry.author),
    coAuthor: toAuthor(entry.coAuthor),
  };
}

const created = (study) => Date.parse(study.createdAt) || 0;
// The publish date picked in the CMS decides the order; it has no time of day.
const published = (study) => Date.parse(study.publishDate || (study.createdAt || "").slice(0, 10)) || 0;

/**
 * All live case studies, newest first (older records have no date and keep the
 * database order). Archived or deleted ones are not in this collection.
 *
 * Refreshed at most once a minute. A failed request throws on purpose: Next.js
 * then keeps serving the last good copy instead of publishing an empty page.
 */
export async function getLiveCaseStudies() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL}/case-studies.json`,
    { next: { revalidate: 60 } },
  );
  if (!res.ok) throw new Error(`Case studies database responded with ${res.status}`);
  const data = (await res.json()) || {};
  return Object.entries(data)
    .map(([id, entry]) => toCaseStudy(id, entry))
    .sort((a, b) => published(b) - published(a) || created(b) - created(a));
}

export async function getLiveCaseStudy(id) {
  const studies = await getLiveCaseStudies();
  return studies.find((study) => study.id === id) || studies.find((study) => study.slug === id) || null;
}
