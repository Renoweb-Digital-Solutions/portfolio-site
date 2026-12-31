import React from 'react'

import { getLiveCaseStudy } from '@/lib/caseStudies';
import InternalCaseStudyPage from '@/components/CaseStudiesPage/InternalCaseStudyPage';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
    const { id } = await params;
    
    const caseStudy = await getLiveCaseStudy(id);

    if (!caseStudy) {
        return {
            title: 'Case Study Not Found',
        };
    }

    const seo = caseStudy.seo || {};

    return {
        title: seo.metaTitle || caseStudy.title,
        description: seo.metaDescription || caseStudy.about_client,
        alternates: {
            canonical: seo.canonicalUrl,
        },
        openGraph: {
            title: seo.ogTitle || seo.metaTitle || caseStudy.title,
            description: seo.ogDescription || seo.metaDescription || caseStudy.about_client,
            images: seo.ogImageUrl ? [seo.ogImageUrl] : (caseStudy.bannerUrl ? [caseStudy.bannerUrl] : []),
        },
    };
}

// Optional JSON-LD typed in the CMS; ignored when it is not valid JSON.
function structuredData(text) {
    try {
        return text ? JSON.stringify(JSON.parse(text)).replace(/</g, '\\u003c') : null;
    } catch {
        return null;
    }
}

const page = async ({ params }) => {
    const { id } = await params;

    const caseStudy = await getLiveCaseStudy(id);

    // Missing, archived or deleted in the CMS
    if (!caseStudy) notFound();

    const schema = structuredData(caseStudy.schemaStructuredData);

    return (
        <div>
            {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />}
            <InternalCaseStudyPage caseStudy={caseStudy} />
        </div>
    )
}

export default page