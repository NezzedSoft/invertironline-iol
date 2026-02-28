import { motion } from 'framer-motion';
import { DollarSign, Shield, Zap, Smartphone, Building2, Users, TrendingUp, HeadphonesIcon } from 'lucide-react';

const mainBenefits = [
  {
    icon: DollarSign,
    title: '$0 de apertura',
    description: 'Sin costo de apertura ni mantenimiento de cuenta',
  },
  {
    icon: Zap,
    title: 'Ejecución inmediata',
    description: 'Operá en segundos con nuestra plataforma optimizada',
  },
  {
    icon: Shield,
    title: 'Máxima seguridad',
    description: 'Regulados por CNV. Tus inversiones protegidas',
  },
  {
    icon: Smartphone,
    title: 'App móvil completa',
    description: 'Invertí desde donde estés, iOS y Android',
  },
];

const services = [
  {
    icon: Building2,
    title: 'IOL Empresas',
    description: 'Soluciones corporativas para gestión de tesorería',
  },
  {
    icon: Users,
    title: 'Wealth Management',
    description: 'Asesoramiento personalizado para grandes patrimonios',
  },
  {
    icon: TrendingUp,
    title: 'Advisory',
    description: 'Estrategias a medida con nuestros expertos',
  },
  {
    icon: HeadphonesIcon,
    title: 'Soporte Premium',
    description: 'Atención dedicada 24/7 para todos tus clientes',
  },
];

export default function Benefits() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0A1F44] via-[#001F3F] to-[#0A1F44] overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              x: [null, Math.random() * window.innerWidth],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            ¿Por qué elegir{' '}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">
              IOL?
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            La plataforma de inversiones más completa y confiable de Argentina
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {mainBenefits.map((benefit, index) => (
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
              className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 text-center"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-cyan-500/30"
              >
                <benefit.icon className="w-8 h-8 text-white" />
              </motion.div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00D4FF] transition-colors">
                {benefit.title}
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            Más de nuestros{' '}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">
              servicios
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4"
                >
                  <service.icon className="w-6 h-6 text-white" />
                </motion.div>

                <h4 className="text-lg font-bold text-white mb-2">
                  {service.title}
                </h4>

                <p className="text-gray-400 text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#00D4FF]/10 to-[#7C3AED]/10 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-12 text-center"
        >
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Creá tu cuenta gratis y{' '}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">
              potenciá tu dinero hoy
            </span>
          </h3>

          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Unite a más de 2 millones de inversores que confían en IOL para hacer crecer su patrimonio
          </p>

          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 50px rgba(0, 212, 255, 0.8)',
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white px-12 py-6 rounded-full text-xl font-bold shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all inline-flex items-center gap-3"
          >
            Abrir cuenta gratis ahora
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
