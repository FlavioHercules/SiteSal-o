import { motion } from 'framer-motion';
import { Cpu, Zap, ScanFace, Waves } from 'lucide-react';

const technologies = [
  {
    icon: Waves,
    title: 'Ultraformer',
    description: 'Tecnologia de ultrassom microfocado para lifting facial sem cirurgia.',
  },
  {
    icon: Zap,
    title: 'Laser Facial',
    description: 'Renovação celular profunda com precisão e alta performance.',
  },
  {
    icon: ScanFace,
    title: 'Lavieen',
    description: 'Tratamento premium para textura, manchas e rejuvenescimento.',
  },
  {
    icon: Cpu,
    title: 'Radiofrequência',
    description: 'Estimulação intensa de colágeno e melhora da firmeza da pele.',
  },
];

export default function Technology() {
  return (
    <section className="py-28 bg-[#F8F5F2]">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] text-sm mb-4">
            Tecnologia
          </p>

          <h2 className="text-5xl md:text-6xl mb-6">
            Equipamentos de última geração
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Utilizamos tecnologias avançadas para entregar resultados
            sofisticados, seguros e naturais.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group bg-white rounded-[32px] p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <Icon size={30} className="text-[#C9A96E]" />
                </div>

                <h3 className="text-2xl mb-4 font-semibold">
                  {tech.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {tech.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}