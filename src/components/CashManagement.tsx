import { motion } from 'framer-motion';
import { TrendingUp, Clock, Zap } from 'lucide-react';

export default function CashManagement() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0A1F44] to-[#001F3F] overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00D4FF] rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7C3AED] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-[#00D4FF]/10 to-[#7C3AED]/10 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-4"
              >
                ¡NUEVO PRODUCTO!
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
              >
                FCI en pesos{' '}
                <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">
                  IOL Cash Management
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-300 mb-8"
              >
                ¿Tenés pesos quietos? Rendí con TNA estimada{' '}
                <span className="text-[#00D4FF] font-bold text-2xl">34%</span>, disponible en 24 hs.
              </motion.p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center gap-3 bg-white/5 p-4 rounded-xl"
                >
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  <div>
                    <div className="text-sm text-gray-400">TNA</div>
                    <div className="text-lg font-bold text-white">34%</div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="flex items-center gap-3 bg-white/5 p-4 rounded-xl"
                >
                  <Clock className="w-6 h-6 text-[#00D4FF]" />
                  <div>
                    <div className="text-sm text-gray-400">Disponible</div>
                    <div className="text-lg font-bold text-white">24 hs</div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                  className="flex items-center gap-3 bg-white/5 p-4 rounded-xl"
                >
                  <Zap className="w-6 h-6 text-yellow-400" />
                  <div>
                    <div className="text-sm text-gray-400">Inversión</div>
                    <div className="text-lg font-bold text-white">Mínima</div>
                  </div>
                </motion.div>
              </div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 212, 255, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl shadow-cyan-500/30"
              >
                CONOCER MÁS
              </motion.button>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex-1 flex justify-center"
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-[#00D4FF]/20 to-[#7C3AED]/20 border border-cyan-500/30 flex items-center justify-center"
                >
                  <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] flex items-center justify-center shadow-2xl shadow-cyan-500/50">
                    <div className="text-center">
                      <div className="text-5xl sm:text-6xl font-bold text-white mb-2">34%</div>
                      <div className="text-xl text-white/90">TNA</div>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-0 right-0 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center shadow-lg"
                >
                  <TrendingUp className="w-8 h-8 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
