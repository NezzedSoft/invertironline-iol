import { motion } from 'framer-motion';
import { FileText, TrendingUp, Brain, PieChart } from 'lucide-react';

const reports = [
  {
    icon: FileText,
    title: 'Research & Alternativas de inversión argentina',
    description: 'Análisis profundo de las mejores oportunidades del mercado local con proyecciones y recomendaciones de nuestros expertos.',
    tag: 'NUEVO',
    color: 'from-[#00D4FF] to-cyan-600',
  },
  {
    icon: PieChart,
    title: 'Portafolios sugeridos Argentina - Febrero 2026',
    description: 'Estrategias diversificadas para diferentes perfiles de riesgo. Modelos conservadores, moderados y agresivos.',
    tag: 'ACTUALIZADO',
    color: 'from-[#7C3AED] to-purple-600',
  },
  {
    icon: Brain,
    title: '¿En qué invierten los gurúes financieros?',
    description: 'Seguí las estrategias de los inversores más exitosos del mundo. Warren Buffett, Ray Dalio y más.',
    tag: 'DESTACADO',
    color: 'from-orange-400 to-red-500',
  },
  {
    icon: TrendingUp,
    title: 'CEDEARs: Las mejores opciones del mes',
    description: 'Análisis técnico y fundamental de las empresas más prometedoras para invertir desde Argentina.',
    tag: 'POPULAR',
    color: 'from-green-400 to-emerald-600',
  },
];

export default function Reports() {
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
            Reportes y{' '}
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] bg-clip-text text-transparent">
              Novedades
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Mantenete informado con análisis y estrategias de nuestros expertos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {reports.map((report, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/5 group-hover:to-purple-500/5 transition-all duration-300" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`w-14 h-14 bg-gradient-to-br ${report.color} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <report.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className={`bg-gradient-to-r ${report.color} text-white px-3 py-1 rounded-full text-xs font-bold`}
                  >
                    {report.tag}
                  </motion.div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00D4FF] transition-colors">
                  {report.title}
                </h3>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {report.description}
                </p>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="text-[#00D4FF] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  Leer más
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </div>

              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full text-lg font-semibold text-white border-2 border-cyan-500/50 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all inline-flex items-center gap-2"
          >
            Ver todos los reportes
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
