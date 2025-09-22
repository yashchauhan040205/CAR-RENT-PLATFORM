import React from 'react'
import Hero from '../components/Hero'
import FeaturedSecation from '../components/FeaturedSecation'
import Banner from '../components/Banner'
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <>
        <Hero/>
        <FeaturedSecation/>
        <Banner/>
        <Testimonial/>
        <Newsletter/>
    </>
  )
}

export default Home