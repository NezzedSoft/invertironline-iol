import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CashManagement from './components/CashManagement';
import ProductsGrid from './components/ProductsGrid';
import YPFPromo from './components/YPFPromo';
import Reports from './components/Reports';
import Benefits from './components/Benefits';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    document.title = 'IOL - Invertí en Argentina y EE.UU. | Plataforma Líder de Inversiones Online';
  }, []);

  return (
    <div className="min-h-screen bg-[#0A1F44] overflow-x-hidden">
      <Navbar />
      <Hero />
      <CashManagement />
      <ProductsGrid />
      <YPFPromo />
      <Reports />
      <Benefits />
      <Footer />
    </div>
  );
}

export default App;
