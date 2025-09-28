import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Hero from '../Home/Components/Hero'
import "../Home/HomeStyles.css"
import About from '../Home/Components/About'
import Services from '../Home/Components/Services'
import CallToAction from '../Home/Components/CallToAction'
import Faq from '../Home/Components/Faq'
import Footer from '../../Components/Footer/Footer'


const Home = () => {
  return (
    <div>
     <Navbar/>
     <Hero/>
     <About  heading="About us"/>
     <Services/>
     <CallToAction/> 
     <Faq/>
     <Footer/>
    </div>
  )
}

export default Home;