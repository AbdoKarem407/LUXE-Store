import { useState } from 'react'

import './App.css'
import Navbar from './Components/Navbar'
import { Hero } from './Components/Hero'
import Products from './Components/Products'
import Featured from './Components/Featured'
import SaleBanner from './Components/SaleBanner'
import StoreBenefits from './Components/StoreBenefits'
import Newsletter from './Components/Newsletter'
import Footer from './Components/Footer'


function App() {
 

  return (
<>
<Navbar />
<Hero />
<Products />
<Featured />
<SaleBanner />
<StoreBenefits />
<Newsletter />
<Footer/>
</>
  )
}

export default App
