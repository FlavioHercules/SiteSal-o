import { motion } from 'framer-motion';
import {
  Camera,
  MessageCircle,
  Phone,
  ArrowUpRight
} from 'lucide-react';

export default function Footer() {
  const links = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Tratamentos', href: '#tratamentos' },
    { label: 'Contato', href: '#contato' }
  ];

  const whatsappLink =
    'https://wa.me/5574999999999?text=Olá,%20quero%20agendar%20uma%20avaliação';

  const instagramLink = 'https://instagram.com/SEUINSTAGRAM';

  return (
    <footer className="relative overflow-hidden bg-[#111111] text-white pt-24 pb-10">
      <div className="absolute left-0 top-0 w-96 h-96 bg-[#C9A96E]/10 blur-[160px] rounded-full" />
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#DFC198]/10 blur-[160px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 rounded-[40px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-6"
        >
          <div>
            <p className="uppercase tracking-[4px] text-[#C9A96E] text-sm mb-3">
              Beauty Experience
            </p>

            <h2 className="text-3xl md:text-5xl font-semibold">
              Pronta para elevar sua beleza?
            </h2>
          </div>

          <a
            href="#contato"
            className="bg-[#C9A96E] hover:scale-105 transition px-8 py-4 rounded-full flex items-center gap-3 shadow-xl"
          >
            Agendar Avaliação
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

        {/* Main */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">
          <div>
            <h2 className="text-4xl font-semibold text-[#C9A96E] mb-4">
              Beauté
            </h2>

            <p className="text-gray-400 leading-relaxed">
              Sofisticação, tecnologia e excelência para realçar sua beleza natural.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xl mb-5 font-semibold">Navegação</h3>

            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#C9A96E] transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl mb-5 font-semibold">Contato</h3>

            <div className="space-y-5 text-gray-400">
              <a
                href="tel:+5574999999999"
                className="flex items-center gap-3 hover:text-[#C9A96E] transition"
              >
                <Phone size={18} className="text-[#C9A96E]" />
                <span>(74) 99999-9999</span>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-[#C9A96E] transition"
              >
                <MessageCircle size={18} className="text-[#C9A96E]" />
                <span>WhatsApp Premium</span>
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl mb-5 font-semibold">Redes</h3>

            <div className="flex gap-4">
              <a
                href={instagramLink}
                target="_blank"
                rel="noreferrer"
              >
                <motion.div
                  whileHover={{ scale: 1.1, y: -4 }}
                  className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9A96E] transition"
                >
                  <Camera size={20} />
                </motion.div>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                <motion.div
                  whileHover={{ scale: 1.1, y: -4 }}
                  className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9A96E] transition"
                >
                  <MessageCircle size={20} />
                </motion.div>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
          <p>© 2026 Beauté Premium. Todos os direitos reservados.</p>
          <p>Desenvolvido com foco em luxo e conversão.</p>
        </div>
      </div>
    </footer>
  );
}