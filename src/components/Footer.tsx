import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  Productos: ['Dólares', 'CEDEARs', 'Fondos Comunes', 'Acciones', 'Bonos', 'Cuenta USA'],
  Herramientas: ['Plataforma Web', 'App Móvil', 'Trading Avanzado', 'Cotizaciones', 'Calculadoras'],
  Estrategias: ['Análisis de Mercado', 'Portafolios Sugeridos', 'Research', 'Webinars', 'Academia IOL'],
  Soporte: ['Centro de Ayuda', 'FAQs', 'Tutoriales', 'Contacto', 'Sucursales'],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0A1F44] to-[#000814] border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-white mb-4">
                IOL<span className="text-[#00D4FF]">.</span>
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                La principal plataforma de inversiones online de Argentina desde 1999.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-4 h-4 text-[#00D4FF]" />
                  <span className="text-sm">0810-345-4765</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-4 h-4 text-[#00D4FF]" />
                  <span className="text-sm">info@iol.com.ar</span>
                </div>
                <div className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-4 h-4 text-[#00D4FF] mt-1" />
                  <span className="text-sm">25 de Mayo 359, Piso 7<br />C1002ABG CABA, Argentina</span>
                </div>
              </div>
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h4 className="text-white font-bold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5 }}
                      className="text-gray-400 hover:text-[#00D4FF] transition-colors text-sm"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-cyan-500/10 pt-8 mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/5 hover:bg-gradient-to-r hover:from-[#00D4FF] hover:to-[#7C3AED] border border-cyan-500/20 hover:border-cyan-500 rounded-full flex items-center justify-center transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                </motion.a>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <a href="#" className="hover:text-[#00D4FF] transition-colors">Términos y Condiciones</a>
              <span>•</span>
              <a href="#" className="hover:text-[#00D4FF] transition-colors">Política de Privacidad</a>
              <span>•</span>
              <a href="#" className="hover:text-[#00D4FF] transition-colors">Marco Legal</a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-gray-500 leading-relaxed"
        >
          <p className="mb-2">
            INVERTIRONLINE S.A.U. es un Agente de Liquidación y Compensación y Agente de Colocación y Distribución Integral de FCI registrado bajo el N° 273 de la Comisión Nacional de Valores (CNV), y es un Agente Productor de Mercado Abierto Electrónico S.A. registrado bajo el N° 12.
          </p>
          <p className="mb-2">
            Actividades sujetas a supervisión de CNV. Los fondos de clientes están protegidos según la normativa vigente.
          </p>
          <p className="mt-6 text-gray-400">
            © 2026 INVERTIRONLINE S.A.U. Todos los derechos reservados.
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent opacity-50" />
    </footer>
  );
}
