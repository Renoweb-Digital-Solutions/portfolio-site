import Case_studies_page from '@/components/CaseStudiesPage/Case_studies_page'
import { getLiveCaseStudies } from '@/lib/caseStudies'
import React from 'react'

const page = async () => {
    const data = await getLiveCaseStudies()
    return (
        <div>
            <Case_studies_page case_studies={data} />
        </div>
    )
}




export default page