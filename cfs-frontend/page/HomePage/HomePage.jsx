import ServicesSection from '@/components/HomeSection/ServicesSection'
import SwiperBanner from '@/components/HomeSection/SwiperBanner'
import HomeContactSection from '@/components/HomeSection/HomeContactSection'
import React from 'react'
import WhyChooseUs from './WhyChooseUs'
import IndustriesServe from '@/components/HomeSection/IndustriesServe'
import LatestPost from '@/components/HomeSection/LatestPost'
import CTA from '@/components/HomeSection/CTA'

const HomePage = ({ initialBlogs = [] }) => {
  return (
    <div>
      <SwiperBanner />
      <HomeContactSection />
      <ServicesSection />
      <WhyChooseUs />
      <IndustriesServe />
      <LatestPost initialBlogs={initialBlogs} />
      <CTA />
    </div>
  )
}

export default HomePage
