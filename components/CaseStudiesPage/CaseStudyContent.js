// A case study written in the CMS rich text editor: banner, article and tags.

const styles = `
.case-study-content { color: #d1d5db; font-size: 1.125rem; line-height: 1.8; overflow-wrap: anywhere; }
.case-study-content > :first-child { margin-top: 0; }
.case-study-content h1, .case-study-content h2 { color: #60a5fa; font-size: 1.5rem; font-weight: 700; line-height: 1.3; margin: 3.5rem 0 1.25rem; }
.case-study-content h3 { color: #fff; font-size: 1.25rem; font-weight: 600; margin: 2rem 0 0.75rem; }
.case-study-content h4, .case-study-content h5, .case-study-content h6 { color: #fff; font-weight: 600; margin: 1.5rem 0 0.5rem; }
.case-study-content p { margin: 0 0 1.25rem; }
.case-study-content strong, .case-study-content b { color: #fff; font-weight: 700; }
.case-study-content a { color: #60a5fa; text-decoration: underline; }
.case-study-content ul, .case-study-content ol { margin: 0 0 1.5rem; padding-left: 1.5rem; }
.case-study-content ul { list-style: disc; }
.case-study-content ol { list-style: decimal; }
.case-study-content li { margin-bottom: 0.6rem; padding-left: 0.25rem; }
.case-study-content li::marker { color: #60a5fa; }
.case-study-content blockquote { background: #111827; border: 1px solid #1f2937; border-radius: 0.75rem; font-style: italic; margin: 1.5rem 0; padding: 1.5rem 2rem; }
.case-study-content img { border-radius: 0.75rem; height: auto; margin: 1.5rem 0; max-width: 100%; }
.case-study-content pre { background: #111827; border-radius: 0.75rem; font-size: 0.9rem; margin: 1.5rem 0; overflow-x: auto; padding: 1rem 1.25rem; }
.case-study-content table { border-collapse: collapse; display: block; font-size: 1rem; margin: 1.5rem 0; overflow-x: auto; }
.case-study-content th, .case-study-content td { border: 1px solid #374151; min-width: 8rem; padding: 0.6rem 0.8rem; text-align: left; }
.case-study-content th { background: #1f2937; color: #fff; }
.case-study-content hr { border-color: #1f2937; margin: 2.5rem 0; }
/* The editor saves its own "remove image" button next to each picture */
.case-study-content [data-img-id] > button { display: none; }
`;

export default function CaseStudyContent({ caseStudy }) {
    return (
        <article className="mb-16">
            <style>{styles}</style>
            <p className="-mt-6 mb-10 text-sm text-gray-500">
                {[caseStudy.publishDate, caseStudy.readTime].filter(Boolean).join(" • ")}
            </p>
            {caseStudy.bannerUrl && (
                <img
                    src={caseStudy.bannerUrl}
                    alt={caseStudy.title}
                    className="w-full rounded-2xl border border-gray-800 mb-12"
                />
            )}
            <div className="case-study-content" dangerouslySetInnerHTML={{ __html: caseStudy.content }} />
            {caseStudy.tags?.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2">
                    {caseStudy.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 text-xs">
                            #{tag}
                        </span>
                    ))}
                </div>
            )}
        </article>
    );
}
