import { motion } from 'framer-motion';
import { TrendingUp, Shield, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  useEffect(() => {
    const timer1 = setInterval(() => {
      setCount1((prev) => {
        if (prev < 2) return prev + 0.05;
        clearInterval(timer1);
        return 2;
      });
    }, 30);

    const timer2 = setInterval(() => {
      setCount2((prev) => {
        if (prev < 25) return prev + 0.5;
        clearInterval(timer2);
        return 25;
      });
    }, 30);

    return () => {
      clearInterval(timer1);
      clearInterval(timer2);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1F44] via-[#001F3F] to-[#0A1F44]">
      <div className="absolute inset-0 opacity-30">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              x: [null, Math.random() * window.innerWidth],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44] via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            ¡Invertir es{' '}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">
              poder!
            </span>
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Con IOL invertís en la Bolsa de Argentina y EE.UU. desde una plataforma{' '}
            <span className="text-[#00D4FF] font-semibold">rápida</span>,{' '}
            <span className="text-[#00D4FF] font-semibold">simple</span> y{' '}
            <span className="text-[#00D4FF] font-semibold">segura</span>.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-8 justify-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-6 py-4 rounded-2xl border border-cyan-500/20">
              <Users className="w-8 h-8 text-[#00D4FF]" />
              <div className="text-left">
                <div className="text-3xl font-bold text-white">+{count1.toFixed(1)}M</div>
                <div className="text-sm text-gray-400">Inversores</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm px-6 py-4 rounded-2xl border border-cyan-500/20">
              <Shield className="w-8 h-8 text-[#7C3AED]" />
              <div className="text-left">
                <div className="text-3xl font-bold text-white">{Math.round(count2)} años</div>
                <div className="text-sm text-gray-400">Invirtiendo con vos</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0, 212, 255, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              className="group relative bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl shadow-cyan-500/50 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Abrí tu cuenta gratis en minutos
                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] to-[#00D4FF]"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-5 rounded-full text-lg font-semibold text-white border-2 border-cyan-500/50 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all"
            >
              Ver tarifas $0
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-3 bg-cyan-400 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
