import React from 'react'
import PropertyBanner from './PropertyBanner'
import FinalCalculator from '@/components/Calculator/FinalCalculator'
import PropertyLoanFeatured from './PropertyLoanFeatured'
import PropertyTypes from './PropertyTypes'
import LoanProcessSection from './LoanProcessSection'
import EligibilitySection from './EligibilitySection'
import DocumentsRequired from './DocumentsRequired'
import WhyChooseUs from './WhyChooseUs'
import UseCases from './UseCases'
import FaqSection from '@/components/Common/FaqSection'
import LoanInternalLinks from '@/components/Finance/LoanInternalLinks'
import FinalCTA from './FinalCTA'

const PropertyLoanPage = ({ faqs = [] }) => {
  return (
    <div className="bg-white">
        <PropertyBanner/>
        
        {/* We place the calculator right after the banner for high utility */}
        <div className="py-12 bg-slate-50 border-b border-gray-100">
          <FinalCalculator/>
        </div>

        <PropertyLoanFeatured />
        <PropertyTypes />
        <LoanProcessSection />
        <EligibilitySection />
        <DocumentsRequired />
        <WhyChooseUs />
        <UseCases />
        <FaqSection
          title="Loan Against Property in Noida — Frequently Asked Questions"
          subtitle="Learn about property valuation, collateral documentation, and partner lender eligibility."
          faqs={faqs}
        />
        <LoanInternalLinks currentPath="/services/property-loan" />
        <FinalCTA />
    </div>
  ) 
}

export default PropertyLoanPage;
