import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Booking from './pages/Booking';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Temporary page component
function PlaceholderPage({ title }) {
  return (
    <main className="container" style={{ paddingBlock: '120px' }}>
      <span className="section-eyebrow">RAY BEAUTY ARTISTRY</span>
      <h1>{title}</h1>
      <p>Something beautiful is coming.</p>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;