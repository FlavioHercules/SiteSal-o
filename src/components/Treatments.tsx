import { motion } from 'framer-motion';
import {
  Sparkles,
  Syringe,
  ScanFace,
  Waves,
  Zap,
  HeartPulse
} from 'lucide-react';

const treatments = [
  {
    title: 'Toxina Botulínica',
    icon: Syringe,
    number: '01',
    description: 'Suavização de linhas de expressão com naturalidade.',
  },
  {
    title: 'Preenchimento Facial',
    icon: ScanFace,
    number: '02',
    description: 'Harmonização e definição dos contornos faciais.',
  },
  {
    title: 'Bioestimuladores',
    icon: Sparkles,
    number: '03',
    description: 'Estímulo de colágeno para firmeza e rejuvenescimento.',
  },
  {
    title: 'Ultraformer',
    icon: Waves,
    number: '04',
    description: 'Lifting avançado sem cirurgia.',
  },
  {
    title: 'Laser Facial',
    icon: Zap,
    number: '05',
    description: 'Renovação celular com alta precisão.',
  },
  {
    title: 'Skin Care Premium',
    icon: HeartPulse,
    number: '06',
    description: 'Protocolos personalizados para saúde da pele.',
  },
];

export default function Treatments() {
  return (
    <section
      id="tratamentos"
      className="py-32 bg-gradient-to-b from-[#f8f5f2] to-white relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-[#C9A96E]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#DFC198]/20 rounded-full blur-[160px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] text-sm mb-4">
            Tratamentos
          </p>

          <h2 className="text-5xl md:text-7xl mb-6 leading-tight">
            Tecnologia aplicada à beleza
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Tratamentos de alta performance desenvolvidos para entregar
            naturalidade, sofisticação e resultados excepcionais.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => {
            const Icon = treatment.icon;

            return (
              <motion.div
                key={treatment.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -12 }}
                className="group relative overflow-hidden rounded-[32px] border border-white/60 bg-white/70 backdrop-blur-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                {/* glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E]/0 via-[#C9A96E]/0 to-[#C9A96E]/10 opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center group-hover:scale-110 transition">
                      <Icon size={30} className="text-[#C9A96E]" />
                    </div>

                    <span className="text-5xl font-bold text-gray-100">
                      {treatment.number}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold mb-4">
                    {treatment.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {treatment.description}
                  </p>

                  <button className="text-[#C9A96E] font-semibold group-hover:translate-x-2 transition">
                    Saiba mais →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}