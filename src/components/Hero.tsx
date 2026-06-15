import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#F8F5F2] pt-32">
      <div className="max-w-7xl mx-auto px-6 min-h-screen grid lg:grid-cols-2 items-center gap-12">
        
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] mb-4 text-sm">
            Realce sua melhor versão
          </p>

          <h1 className="text-5xl md:text-7xl font-semibold leading-tight mb-6">
            Beleza que nasce da sua essência
          </h1>

          <p className="text-gray-600 text-lg max-w-xl mb-8">
            Tratamentos personalizados que valorizam sua beleza natural com
            segurança, tecnologia e sofisticação.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-[#C9A96E] text-white px-8 py-4 rounded-full hover:scale-105 transition">
              Agendar Avaliação
            </button>

            <button className="border border-[#C9A96E] text-[#C9A96E] px-8 py-4 rounded-full hover:bg-[#C9A96E] hover:text-white transition">
              Conhecer Tratamentos
            </button>
          </div>
        </motion.div>

        {/* Imagem */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-[#DFC198] to-[#C9A96E] blur-3xl opacity-30 rounded-full"></div>

          <img
            src="https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Beauty"
            className="relative rounded-[32px] shadow-2xl object-cover w-full h-[700px]"
          />
        </motion.div>
      </div>
    </section>
  );
}