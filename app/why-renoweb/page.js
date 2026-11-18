import Link from "next/link";
import { FiActivity, FiArrowRight, FiBarChart2, FiBookOpen, FiCheckCircle, FiCode, FiCompass, FiEye, FiGitBranch, FiLayers, FiLink, FiSearch, FiShield, FiTarget, FiUsers, FiZap } from "react-icons/fi";
import styles from "./principles.module.css";

// # Keep the reference principles in order, using blues from the supplied brand palette for each stage.
const chapters = [
    {
        id: "evidence", label: "Start with evidence", note: "Clarity before commitment.", accent: "78, 200, 239",
        principles: [
            { title: "We only talk through data.", text: "Every month, without exception, clients receive the analytics and data behind the growth we’re driving, not a summary written to sound good.", icon: FiBarChart2 },
            { title: "We give data-backed guarantees.", text: "And, where our diagnostics support it, financial guarantees. A roadmap built on rigorous analysis can be underwritten with confidence.", icon: FiShield },
            { title: "We sequence KPIs to what a business can actually sustain.", text: "Early-stage founders get help hitting the metrics that matter immediately: sales and customers. Then we widen the scope, instead of asking them to wait for results.", icon: FiTarget },
        ],
    },
    {
        id: "partnership", label: "Build on trust", note: "Your business comes first.", accent: "48, 143, 239",
        principles: [
            { title: "We only propose what’s best for the client.", text: "Not what’s most profitable for us. Our recommendations are sometimes work we don’t do, and we say so, every time.", icon: FiCheckCircle },
            { title: "We build partnerships, not transactions.", text: "Trust compounds into expanded scope and referrals over time. We have no interest in extracting the most from a client overnight and moving on.", icon: FiLink },
            { title: "We diagnose the gaps before we ever pitch.", text: "Most prospects don’t know the full extent of their own digital problems. We map them first, before we propose anything.", icon: FiSearch },
        ],
    },
    {
        id: "foundations", label: "Get the foundations right", note: "Built for the business in front of us.", accent: "68, 96, 239",
        principles: [
            { title: "We only do custom implementation.", text: "No templated packages, no cookie-cutter execution. Every roadmap is built for the business in front of us.", icon: FiCode },
            { title: "We fix foundations before we chase growth.", text: "Our Critical Action Phase exists because most execution failures trace back to skipped fundamentals, not bad ideas.", icon: FiLayers },
            { title: "Our biggest strength is research.", text: "We frequently uncover data about a client’s own business that they didn’t have themselves.", icon: FiCompass },
        ],
    },
    {
        id: "systems", label: "Make excellence repeatable", note: "Experience, engineered into the work.", accent: "78, 200, 239",
        principles: [
            { title: "We’ve built proprietary systems, frameworks, and software.", text: "Growth isn’t reinvented from scratch for every client. It’s engineered on a tested operating system.", icon: FiGitBranch },
            { title: "We bring 10+ years of individual and 25+ years of combined team experience.", text: "Across 120+ industries and 500+ clients. Applied, not theoretical.", icon: FiUsers },
            { title: "We are radically transparent.", text: "With clients, we share visibility into results. With our team, we share the actual deal sizes behind their work.", icon: FiEye },
        ],
    },
    {
        id: "value", label: "Build something that lasts", note: "Long-term value is the point.", accent: "48, 143, 239",
        principles: [
            { title: "We document everything as structure.", text: "Systems and SOPs exist for every function, so quality doesn’t depend on any one person’s memory.", icon: FiBookOpen },
            { title: "Innovation is a company habit, not a department.", text: "From creative execution to internal software, we treat brainstorming new approaches as standard operating procedure.", icon: FiZap },
            { title: "We refuse to be a vanity expense.", text: "Renoweb exists to be an investment, not a cost line. Where a prospect only wants optics, we say no.", icon: FiActivity },
        ],
    },
];

export const metadata = {
    title: "Why Renoweb | The Principles Behind the Work",
    description: "Explore the 15 operating principles behind Renoweb: data-backed decisions, strong foundations, custom systems, and lasting partnerships.",
    alternates: { canonical: "https://renowebhq.com/why-renoweb" },
};

// # SVG paths share normalized lengths so each pulse follows its own branch at a consistent pace.
function BranchLines() {
    return (
        <svg className={styles.branches} viewBox="0 0 1200 90" fill="none" preserveAspectRatio="none" aria-hidden="true">
            {["M600 0V18Q600 34 584 34H216Q200 34 200 50V90", "M600 0V90", "M600 0V18Q600 34 616 34H984Q1000 34 1000 50V90"].map((path, index) => (
                <g key={path}>
                    <path d={path} className={styles.branchLine} vectorEffect="non-scaling-stroke" />
                    <path d={path} pathLength="1" className={styles.branchPulse} style={{ animationDelay: `${index * -1.4}s` }} vectorEffect="non-scaling-stroke" />
                </g>
            ))}
        </svg>
    );
}

export default function WhyRenowebPage() {
    return (
        <main className={`${styles.page} poppins-regular`}>
            <div className={styles.ambient} aria-hidden="true" />
            <header className={styles.hero}>
                <div className={styles.eyebrow}><span /> THE RENOWEB STANDARD</div>
                <h1>Growth is earned.<br /><span>Here’s how we build it.</span></h1>
                <p className={styles.intro}>Fifteen operating principles. One standard.</p>
                <p className={styles.heroCopy}>None of these are slogans. Each exists because its absence, somewhere in the industry, has cost a real business real money.</p>
                <nav aria-label="Explore our principles" className={styles.chapterNav}>
                    {chapters.map((chapter, index) => <a href={`#${chapter.id}`} key={chapter.id}><span>0{index + 1}</span>{["Evidence", "Partnership", "Foundations", "Systems", "Lasting value"][index]}<span aria-hidden="true">↗</span></a>)}
                </nav>
                <div className={styles.root} aria-hidden="true"><FiGitBranch /><span>PRINCIPLES INTO PRACTICE</span></div>
            </header>

            <div className={styles.tree}>
                {chapters.map((chapter, chapterIndex) => (
                    <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-heading`} className={styles.chapter} style={{ "--accent": chapter.accent }}>
                        <div className={styles.chapterHeading}>
                            <span className={styles.chapterIndex}>0{chapterIndex + 1} /</span>
                            <h2 id={`${chapter.id}-heading`}>{chapter.label}</h2>
                            <p>{chapter.note}</p>
                        </div>
                        <BranchLines />
                        <ol className={styles.cards} start={chapterIndex * 3 + 1}>
                            {chapter.principles.map((principle, index) => {
                                const Icon = principle.icon;
                                const number = String(chapterIndex * 3 + index + 1).padStart(2, "0");
                                return (
                                    <li className={styles.card} key={principle.title}>
                                        <span className={styles.connection} aria-hidden="true" />
                                        <div className={styles.cardTop}><div className={styles.icon}><Icon aria-hidden="true" /></div><span className={styles.number}>{number}</span></div>
                                        <h3>{principle.title}</h3>
                                        <p>{principle.text}</p>
                                        <span className={styles.cardFoot} aria-hidden="true">RENOWEB PRINCIPLE <span>/{number}</span></span>
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                ))}
            </div>

            {/* # Match the Services page CTA layout, type sizes, and primary button classes. */}
            <section className={styles.finalCta} aria-labelledby="next-step-heading">
                <span className={styles.endNode} aria-hidden="true"><FiCheckCircle /></span>
                <h2 id="next-step-heading" className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Ready to Build With Us?</h2>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">If this is how you want your business to grow, let’s start with a conversation.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/contact-us" className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#4460ef] px-8 py-4 text-lg font-semibold leading-7 text-white transition-colors hover:bg-[#308fef]">
                        <span>Schedule Consultation</span>
                        <FiArrowRight aria-hidden="true" className="block h-5 w-5 shrink-0 transition-transform motion-safe:group-hover:translate-x-1" />
                    </Link>
                </div>
                <Link className={styles.secondaryLink} href="/case-studies"><span>See the work behind the principles</span><FiArrowRight aria-hidden="true" /></Link>
            </section>
        </main>
    );
}
