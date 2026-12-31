import Link from 'next/link';

export default function CaseStudyNotFound() {
    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
                <Link href="/case-studies" className="text-blue-400 hover:text-blue-300">
                    Back to Case Studies
                </Link>
            </div>
        </div>
    )
}
