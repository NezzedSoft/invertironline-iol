import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, PieChart, Globe, Wallet, LineChart } from 'lucide-react';

const products = [
  {
    icon: DollarSign,
    title: 'Dólares',
    description: 'Mejor cotización en el acto. Comprá y vendé al instante con la mejor tasa del mercado.',
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    icon: PieChart,
    title: 'Fondos Comunes',
    description: 'Diversificá tu portafolio con FCIs gestionados por expertos. Desde $1000.',
    gradient: 'from-[#00D4FF] to-cyan-600',
  },
  {
    icon: Globe,
    title: 'CEDEARs',
    description: 'Invertí en empresas globales (Apple, Tesla, Google) desde Argentina en pesos.',
    gradient: 'from-[#7C3AED] to-purple-600',
  },
  {
    icon: Wallet,
    title: 'Cuenta USA',
    description: 'Accedé al mercado americano con tarifas competitivas. Todo en español.',
    gradient: 'from-blue-400 to-blue-600',
  },
  {
    icon: TrendingUp,
    title: 'Acciones Argentinas',
    description: 'Operá acciones locales con comisiones competitivas y ejecución inmediata.',
    gradient: 'from-orange-400 to-red-500',
  },
  {
    icon: LineChart,
    title: 'Bonos',
    description: 'Renta fija soberana y corporativa. Conocé las mejores oportunidades del mes.',
    gradient: 'from-pink-400 to-rose-600',
  },
];

export default function ProductsGrid() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#001F3F] to-[#0A1F44]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Todo lo que podés{' '}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">
              hacer en IOL
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Una plataforma completa para todas tus inversiones
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                y: -10,
                boxShadow: '0 20px 60px rgba(0, 212, 255, 0.3)',
                transition: { duration: 0.3 }
              }}
              className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/5 group-hover:to-purple-500/5 transition-all duration-300" />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${product.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <product.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00D4FF] transition-colors">
                  {product.title}
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {product.description}
                </p>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="text-[#00D4FF] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Conocé más
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
