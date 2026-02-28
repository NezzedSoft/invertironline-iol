import { motion } from 'framer-motion';
import { Zap, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function YPFPromo() {
  const [timeLeft, setTimeLeft] = useState({
    days: 13,
    hours: 18,
    minutes: 42,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0A1F44] to-[#001F3F] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-orange-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-red-500/20 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-br from-orange-500/10 via-red-500/10 to-yellow-500/10 backdrop-blur-xl border-2 border-orange-500/30 rounded-3xl p-8 sm:p-12 overflow-hidden shadow-2xl"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-8">
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 mb-4"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2"
                  >
                    <Zap className="w-4 h-4" />
                    OPORTUNIDAD EXCLUSIVA
                  </motion.div>
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                    CIERRA PRONTO
                  </div>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
                >
                  ¡Nueva suscripción de{' '}
                  <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                    ON de YPF!
                  </span>
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"
                >
                  <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-orange-500/20">
                    <DollarSign className="w-6 h-6 text-green-400" />
                    <div>
                      <div className="text-sm text-gray-400">Desde</div>
                      <div className="text-lg font-bold text-white">USD 100</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-orange-500/20">
                    <TrendingUp className="w-6 h-6 text-orange-400" />
                    <div>
                      <div className="text-sm text-gray-400">Rendimiento</div>
                      <div className="text-lg font-bold text-white">+6.50%</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-orange-500/20">
                    <Clock className="w-6 h-6 text-[#00D4FF]" />
                    <div>
                      <div className="text-sm text-gray-400">Cierre</div>
                      <div className="text-lg font-bold text-white">11 Feb 15hs</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex items-start gap-2 bg-orange-500/10 border border-orange-500/30 p-4 rounded-xl mb-6"
                >
                  <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-300">
                    Oportunidad de inversión en obligaciones negociables Hard Dollar con rendimientos competitivos. Plazo limitado hasta el 11 de febrero a las 15 hs.
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-6 min-w-[280px]"
              >
                <div className="text-center mb-4">
                  <div className="text-sm text-gray-300 mb-2">Tiempo restante</div>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { value: timeLeft.days, label: 'DÍAS' },
                      { value: timeLeft.hours, label: 'HRS' },
                      { value: timeLeft.minutes, label: 'MIN' },
                      { value: timeLeft.seconds, label: 'SEG' },
                    ].map((item, index) => (
                      <div key={index} className="bg-white/10 rounded-lg p-2">
                        <div className="text-2xl font-bold text-white">{item.value.toString().padStart(2, '0')}</div>
                        <div className="text-xs text-gray-400">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(249, 115, 22, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-5 rounded-full text-lg font-bold shadow-2xl shadow-orange-500/50 hover:shadow-orange-500/70 transition-all"
              >
                SUSCRIBIR A ON HARD DOLLAR
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-5 rounded-full text-lg font-semibold text-white border-2 border-orange-500/50 hover:border-orange-500 hover:bg-orange-500/10 transition-all"
              >
                Más información
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DollarSign({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
