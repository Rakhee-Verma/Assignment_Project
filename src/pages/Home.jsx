import { HeroSection } from '../components/HeroSection';
import ContactForm from './ContactedForm'
import DownloadApp from './DownloadApp'
import Testimonials from './Testimonials'
import CircleOfCare from './CircleOfCare'
import { DoctorsChooseUs } from './DoctorChooseUs'
import { Features } from './Features'
import { FAQSection } from './FAQSection'
import { Header } from '../components/header/Header';
import Footer from '../components/footer/Footer';
import '../App.css'
export const Home = () => {
    return (
        <>
            <Header />
            <HeroSection />
            <Features />
            <DoctorsChooseUs />
            <CircleOfCare />
            <Testimonials />
            <FAQSection />
            <DownloadApp />
            <ContactForm />
            <Footer />
        </>
    )
}