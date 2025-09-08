import React from 'react'
import Hero from '../Hero/Hero'
import Fleet from '../Fleet/Fleet'
import Pricing from '../Pricing/Pricing'
import Reviews from '../Reviews/Reviews'
import BookNow from '../BookNow/BookNow'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Fleet/>
        <Pricing/>
        <Reviews/>
        <BookNow/>
    </div>
  )
}

export default Home