import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { FAQHome } from './components/FAQsection/FAQHOme'
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/faq" element={<FAQHome />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
