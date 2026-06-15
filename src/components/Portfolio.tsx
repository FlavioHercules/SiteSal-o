import { motion } from 'framer-motion';

const images = [
  'https://images.pexels.com/photos/6621468/pexels-photo-6621468.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/6621337/pexels-photo-6621337.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/6621143/pexels-photo-6621143.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/7581572/pexels-photo-7581572.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/5069611/pexels-photo-5069611.jpeg?auto=compress&cs=tinysrgb&w=1200',
];

export default function Portfolio() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] text-sm mb-4">
            Portfólio
          </p>

          <h2 className="text-5xl md:text-6xl mb-6">
            Resultados que falam por si
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Conheça nossos procedimentos, ambiente premium e resultados reais.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-[32px] shadow-lg"
            >
              <img
                src={image}
                alt="Portfolio"
                className="w-full h-[420px] object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-500" />

              <div className="absolute bottom-0 left-0 p-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-500">
                <p className="text-white text-xl font-semibold">
                  Procedimento Premium
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}