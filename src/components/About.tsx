import { motion } from 'framer-motion';
import { Eye, Gem, Target } from 'lucide-react';

export default function About() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Imagem */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-[#C9A96E]/20 blur-3xl rounded-full"></div>

          <img
            src="https://images.pexels.com/photos/6621340/pexels-photo-6621340.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Clínica"
            className="relative rounded-[32px] shadow-2xl w-full h-[700px] object-cover"
          />
        </motion.div>

        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] text-sm mb-4">
            Sobre Nós
          </p>

          <h2 className="text-5xl md:text-6xl mb-6">
            Sofisticação, ciência e arte em cada detalhe
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-10">
            Nossa clínica nasceu com o propósito de elevar a estética a um novo
            nível: mais humano, mais tecnológico e mais personalizado.
            Cada protocolo é desenvolvido para respeitar sua individualidade e
            realçar sua beleza natural.
          </p>

          <div className="space-y-5">
            <div className="bg-[#F8F5F2] p-5 rounded-3xl flex gap-4 items-start">
              <Target className="text-[#C9A96E] mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-1">Missão</h3>
                <p className="text-gray-600">
                  Oferecer tratamentos premium com excelência e segurança.
                </p>
              </div>
            </div>

            <div className="bg-[#F8F5F2] p-5 rounded-3xl flex gap-4 items-start">
              <Eye className="text-[#C9A96E] mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-1">Visão</h3>
                <p className="text-gray-600">
                  Ser referência em estética avançada e inovação.
                </p>
              </div>
            </div>

            <div className="bg-[#F8F5F2] p-5 rounded-3xl flex gap-4 items-start">
              <Gem className="text-[#C9A96E] mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-1">Valores</h3>
                <p className="text-gray-600">
                  Ética, sofisticação, naturalidade e personalização.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}