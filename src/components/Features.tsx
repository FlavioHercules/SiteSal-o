import { ShieldCheck, Sparkles, Award, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Award,
    title: 'Excelência',
    description: 'Atendimento premium com foco em resultados sofisticados.',
  },
  {
    icon: Sparkles,
    title: 'Tecnologia Avançada',
    description: 'Equipamentos modernos para máxima precisão.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança',
    description: 'Protocolos rigorosos em cada procedimento.',
  },
  {
    icon: HeartHandshake,
    title: 'Resultados Naturais',
    description: 'Realce da sua beleza sem perder sua essência.',
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-[#F8F5F2] rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center mb-5">
                  <Icon size={28} className="text-[#C9A96E]" />
                </div>

                <h3 className="text-2xl mb-3 font-semibold">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}