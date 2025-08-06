import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { Ayurveda } from './pages/Ayurveda'
import { Header } from './components/Header'
import Footer from './components/Footer'
import { MainTab } from './pages/Tabs'
function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={
            <>
            <MainTab/>
              <Ayurveda />
            </>
          } />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
