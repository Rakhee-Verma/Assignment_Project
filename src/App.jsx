import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Header } from './components/header/Header'
import { HeroSection } from './components/HeroSection'
import { Features } from './pages/Features'
import Footer from './components/footer/Footer'
import ContactForm from './pages/ContactedForm'
import DownloadApp from './pages/DownloadApp'
import Testimonials from './pages/Testimonials'
import CircleOfCare from './pages/CircleOfCare'
import { DoctorsChooseUs } from './pages/DoctorChooseUs'
import {FAQSection} from './pages/FAQSection'

function App() {


  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <HeroSection />
              <Features />
              <DoctorsChooseUs/>
              <CircleOfCare/>
              <Testimonials/>
              <FAQSection/>
               <DownloadApp/>
              <ContactForm/>
             
            </>
          } />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
