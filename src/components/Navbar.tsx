import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showProductos, setShowProductos] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0A1F44]/95 backdrop-blur-xl border-b border-cyan-500/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-white tracking-tight">
              IOL<span className="text-[#00D4FF]">.</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <div
              className="relative"
              onMouseEnter={() => setShowProductos(true)}
              onMouseLeave={() => setShowProductos(false)}
            >
              <button className="text-gray-300 hover:text-white transition-colors flex items-center gap-1">
                Productos <ChevronDown className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {showProductos && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-[#0A1F44] border border-cyan-500/20 rounded-xl shadow-2xl p-4"
                  >
                    <div className="space-y-2">
                      {['Dólares', 'CEDEARs', 'Fondos Comunes', 'Cuenta USA', 'Acciones', 'Bonos'].map((item) => (
                        <a
                          key={item}
                          href="#"
                          className="block px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-cyan-500/10 transition-all"
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Herramientas</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Estrategias</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Cotizaciones</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">App</a>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button className="text-gray-300 hover:text-white transition-colors px-4 py-2">
              Ingresar
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white px-6 py-2 rounded-full font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/50 transition-all"
            >
              Abrir cuenta
            </motion.button>
          </div>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-[#0A1F44] border-t border-cyan-500/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Productos</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Herramientas</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Estrategias</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Cotizaciones</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">App</a>
              <button className="w-full text-left text-gray-300 hover:text-white transition-colors py-2">
                Ingresar
              </button>
              <button className="w-full bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white px-6 py-3 rounded-full font-semibold">
                Abrir cuenta
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
