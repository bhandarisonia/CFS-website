import React from 'react'
import CareerBanner from './CareerBanner'
import InternshipSection from './InternshipSection'
import JobPostSection from './JobPostSection'
import CareerForm from './CareerForm'

const CareerPage = ({ initialJobs = [] }) => {
  return (
    <div>
        <CareerBanner/>
        <InternshipSection initialJobs={initialJobs}/>
        <JobPostSection initialJobs={initialJobs}/>
        <CareerForm initialJobs={initialJobs}/>
    </div>
  )
}

export default CareerPage