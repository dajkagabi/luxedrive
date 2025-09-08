// Home.jsx
import React from 'react'
import Hero from '../Hero/Hero'
import Fleet from '../Fleet/Fleet'
import Pricing from '../Pricing/Pricing'
import Reviews from '../Reviews/Reviews'
import BookNow from '../BookNow/BookNow'

const Home = () => {
  return (
    <div>
        {/*Smooth Scrolling beginnings */}
        <Hero/>
        <div id="fleet">
          <Fleet/>
        </div>
        <div id="pricing">
          <Pricing/>
        </div>
        <div id="reviews">
          <Reviews/>
        </div>
        <div id="book-now">
          <BookNow/>
        </div>
    </div>
  )
}

export default Home