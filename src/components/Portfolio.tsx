import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const portfolio = [
  {
    title: 'Rejuvenescimento Facial',
    procedure: 'Botox + Bioestimuladores',
    satisfaction: 98,
    naturality: 96,
    recovery: '24h'
  },
  {
    title: 'Lifting sem cirurgia',
    procedure: 'Ultraformer',
    satisfaction: 95,
    naturality: 94,
    recovery: '48h'
  },
  {
    title: 'Renovação da Pele',
    procedure: 'Laser Facial',
    satisfaction: 97,
    naturality: 93,
    recovery: '72h'
  },
  {
    title: 'Firmeza e Colágeno',
    procedure: 'Bioestimuladores',
    satisfaction: 99,
    naturality: 97,
    recovery: '24h'
  },
  {
    title: 'Harmonização Facial',
    procedure: 'Preenchimento',
    satisfaction: 96,
    naturality: 95,
    recovery: '48h'
  },
  {
    title: 'Skin Care Premium',
    procedure: 'Protocolos Personalizados',
    satisfaction: 94,
    naturality: 98,
    recovery: '0h'
  }
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-32 bg-white relative overflow-hidden"
    >
      {/* Background blur */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-[#C9A96E]/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#DFC198]/20 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] text-sm mb-4">
            Casos de Sucesso
          </p>

          <h2 className="text-5xl md:text-7xl mb-6">
            Resultados que impressionam
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Performance clínica, naturalidade estética e protocolos de alta precisão.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -10 }}
              className="group rounded-[32px] border border-[#C9A96E]/15 bg-white shadow-xl p-8 hover:shadow-2xl transition-all duration-500"
            >
              {/* Fake before/after */}
              <div className="relative h-52 rounded-3xl bg-gradient-to-br from-[#1A1A1A] to-[#2C2C2C] overflow-hidden mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-[#C9A96E]/20 to-transparent" />

                <div className="absolute top-5 left-5 text-white text-xs tracking-[3px]">
                  BEFORE
                </div>

                <div className="absolute top-5 right-5 text-white text-xs tracking-[3px]">
                  AFTER
                </div>

                <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/50" />
              </div>

              <div className="flex items-center gap-3 mb-5">
                <Sparkles className="text-[#C9A96E]" size={20} />
                <span className="text-[#C9A96E] font-medium">
                  {item.procedure}
                </span>
              </div>

              <h3 className="text-2xl font-semibold mb-6">
                {item.title}
              </h3>

              <div className="space-y-4 mb-8">
                <Metric label="Satisfação" value={item.satisfaction} />
                <Metric label="Naturalidade" value={item.naturality} />

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Recuperação</span>
                  <span className="font-semibold">{item.recovery}</span>
                </div>
              </div>

              <button className="flex items-center gap-2 text-[#C9A96E] font-semibold group-hover:translate-x-2 transition">
                Ver caso completo
                <ArrowUpRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({
  label,
  value
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="flex justify-between mb-2 text-sm">
        <span className="text-gray-500">{label}</span>
        <span className="font-semibold">{value}%</span>
      </div>

      <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          className="h-full bg-[#C9A96E]"
        />
      </div>
    </div>
  );
}