import { motion } from 'framer-motion';

const treatments = [
  {
    title: 'Toxina Botulínica',
    image:
      'https://images.pexels.com/photos/5069611/pexels-photo-5069611.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Suavização de linhas de expressão com naturalidade.',
  },
  {
    title: 'Preenchimento Facial',
    image:
      'https://images.pexels.com/photos/7581572/pexels-photo-7581572.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Harmonização e definição dos contornos faciais.',
  },
  {
 
  title: 'Bioestimuladores',
  image:
    'https://images.pexels.com/photos/3764011/pexels-photo-3764011.jpeg?auto=compress&cs=tinysrgb&w=1200',
  description: 'Estímulo de colágeno para firmeza e rejuvenescimento.',
},
  {
    title: 'Ultraformer',
    image:
      'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Tecnologia avançada para lifting sem cirurgia.',
  },
  {
    title: 'Laser Facial',
    image:
      'https://images.pexels.com/photos/6621337/pexels-photo-6621337.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Renovação da pele com precisão tecnológica.',
  },
  {
    title: 'Limpeza de Pele',
    image:
      'https://images.pexels.com/photos/6621143/pexels-photo-6621143.jpeg?auto=compress&cs=tinysrgb&w=1200',
    description: 'Purificação profunda para uma pele saudável.',
  },
];

export default function Treatments() {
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
            Tratamentos
          </p>

          <h2 className="text-5xl md:text-6xl mb-6">
            Soluções para cada etapa da sua beleza
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Protocolos personalizados que unem sofisticação, tecnologia
            e resultados naturais.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => (
            <motion.div
              key={treatment.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-[32px] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500"
            >
              <div className="overflow-hidden h-80">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-7">
                <h3 className="text-2xl mb-3 font-semibold">
                  {treatment.title}
                </h3>

                <p className="text-gray-600 mb-5">
                  {treatment.description}
                </p>

                <button className="text-[#C9A96E] font-semibold hover:translate-x-2 transition">
                  Saiba mais →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}