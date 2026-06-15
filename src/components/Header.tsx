import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      const total =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = (window.scrollY / total) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Tratamentos', href: '#tratamentos' },
    { label: 'Tecnologias', href: '#tecnologias' },
    { label: 'Portfólio', href: '#portfolio' },
    { label: 'Contato', href: '#contato' }
  ];

  return (
    <>
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-[3px] bg-[#C9A96E] z-[60]"
        animate={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/60 backdrop-blur-xl shadow-lg border-b border-white/30 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="leading-none"
          >
            <a href="#inicio">
              <h1 className="text-3xl font-bold tracking-[3px]">BEAUTÉ</h1>
              <p className="text-xs tracking-[4px] text-[#C9A96E] mt-1">
                AESTHETIC CLINIC
              </p>
            </a>
          </motion.div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative text-sm uppercase tracking-wider"
              >
                {link.label}

                <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-[#C9A96E] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <button className="hidden lg:flex items-center gap-3 bg-[#C9A96E] text-white px-7 py-3 rounded-full hover:scale-105 transition shadow-lg">
            Consulta Exclusiva
            <ArrowRight size={18} />
          </button>

          {/* Mobile button */}
          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              className="lg:hidden bg-white/95 backdrop-blur-xl shadow-2xl p-6"
            >
              <div className="flex flex-col gap-6">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-lg"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}

                <button className="bg-[#C9A96E] text-white py-4 rounded-full mt-4">
                  Consulta Exclusiva
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}