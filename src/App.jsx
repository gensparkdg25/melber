//Use For Page Navigation react-router-dom
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Works from './components/Works'
import About from './components/About'
import Service from './components/Services'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrolltoTop'



export default function App() {
  return (
      <Router basename="/melbernard-portfolio">

      <ScrollToTop />
      
      <Navbar />
      <div className="min-h-screen flex flex-col justify-between">
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
             <Route path="/works" element={<Works/>} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Service />} />
            
          </Routes>
        </div>
       
        <Footer />
      </div>
    </Router>
       
       
    
   
  )
}
