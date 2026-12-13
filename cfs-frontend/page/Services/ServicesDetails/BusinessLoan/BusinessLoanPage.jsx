"use client";
import React from 'react'
import BusinessBanner from './BusinessBanner'
import FinalCalculator from '@/components/Calculator/FinalCalculator'
import BusinessLoanFeatured from './BusinessLoanFeatured'
import BusinessTypes from './BusinessTypes'
import LoanProcessSection from './LoanProcessSection'
import EligibilitySection from './EligibilitySection'
import DocumentsRequired from './DocumentsRequired'
import WhyChooseUs from './WhyChooseUs'
import UseCases from './UseCases'
import FaqSection from '@/components/Common/FaqSection'
import LoanInternalLinks from '@/components/Finance/LoanInternalLinks'
import FinalCTA from './FinalCTA'

const BusinessLoanPage = ({ faqs = [] }) => {
  return (
    <div className="bg-white">
        <BusinessBanner />
        
        {/* We place the calculator right after the banner for high utility */}
        <div className="py-12 bg-slate-50 border-b border-gray-100">
          <FinalCalculator />
        </div>

        <BusinessLoanFeatured />
        <BusinessTypes />
        <LoanProcessSection />
        <EligibilitySection />
        <DocumentsRequired />
        <WhyChooseUs />
        <UseCases />
        <FaqSection
          title="Business Loan in Noida — Frequently Asked Questions"
          subtitle="Clear answers on MSME funding criteria, financial documents, and lender evaluation."
          faqs={faqs}
        />
        <LoanInternalLinks currentPath="/services/business-loan" />
        <FinalCTA />
    </div>
  ) 
}

export default BusinessLoanPage;