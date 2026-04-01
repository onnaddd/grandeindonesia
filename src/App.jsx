import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import Stats from './components/sections/Stats';
import Services from './components/sections/Services';
import FeaturedProducts from './components/sections/FeaturedProducts';
import CTA from './components/sections/CTA';
import ProductCatalog from './pages/ProductCatalog';
import ProductDetail from './pages/ProductDetail';
import OurTeam from './pages/OurTeam';
import Contact from './pages/Contact';
import EastIndonesiaMatters from './pages/EastIndonesiaMatters';

import ServicesPage from './pages/Services';
import Partners from './pages/Partners';

// Landing Page Component
function LandingPage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <FeaturedProducts />
      <CTA />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Campaign page — full-bleed, no layout wrapper */}
        <Route path="/campaign" element={<EastIndonesiaMatters />} />

        {/* Main site with layout */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/products" element={<ProductCatalog />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/team" element={<OurTeam />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
