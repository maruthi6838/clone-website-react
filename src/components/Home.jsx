import React, { lazy, Suspense } from 'react'
import Banner from './ui/Banner'

const Features = lazy(() => import('./ui/Features'))
const OurProducts = lazy(() => import('./ui/OurProducts'))
const Videos = lazy(() => import('./ui/Videos'))
const Events = lazy(() => import('./ui/Events'))
const Touch = lazy(() => import('./ui/Touch'))
const Newproduct = lazy(() => import('./ui/Newproduct'))



const Home = () => {
  return (
    <div>
      <Banner />
      <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
        <Features />
        <Newproduct />
        <OurProducts />
        <Videos />
        <Events />
        <Touch />
      </Suspense>
    </div>
  )
}

export default Home


