import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { lazy, Suspense } from "react"

import Navbar from './components/ui/Navbar'
import Footer from './components/ui/Footer'
import { Grid } from 'lucide-react'


const Home = lazy(() => import('./components/Home'))
const About = lazy(() => import('./components/About'))
const Products = lazy(() => import('./components/Products'))
const Careers = lazy(() => import('./components/Careers'))
const Support = lazy(() => import('./components/Support'))
const Contact = lazy(() => import('./components/Contact'))
const Login = lazy(() => import('./components/ui/login/Login'))

function App() {
  return (
    <Router>
      <Navbar />


      <Suspense fallback={
        <div className="flex justify-center items-center h-screen text-lg">
          Loading...
        </div>
      }>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/support" element={<Support />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/grid" element={<Grid />} />
          {/* <Route path="/Products" element={<Products/>}/> */}
        </Routes>
      </Suspense>

      <Footer />
    </Router>
  );
}

export default App;
