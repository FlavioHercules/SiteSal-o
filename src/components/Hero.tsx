import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, ScanFace } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen bg-[#F8F5F2] pt-32 relative overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-[#C9A96E]/20 blur-[150px]" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-[#DFC198]/20 blur-[170px]" />

      <div className="max-w-7xl mx-auto px-6 min-h-screen grid lg:grid-cols-2 items-center gap-12 relative z-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] mb-4 text-sm">
            Realce sua melhor versão
          </p>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-semibold leading-tight mb-6">
            Beleza com
            <span className="block text-[#C9A96E]">
              precisão estética
            </span>
          </h1>

          <p className="text-gray-600 text-lg max-w-xl mb-10 leading-relaxed">
            Protocolos exclusivos que unem tecnologia avançada,
            naturalidade e performance clínica para elevar sua autoestima.
          </p>

          <div className="flex gap-4 flex-wrap mb-12">
            <button className="bg-[#C9A96E] text-white px-8 py-4 rounded-full hover:scale-105 transition flex items-center gap-3 shadow-xl">
              Agendar Avaliação
              <ArrowRight size={18} />
            </button>

            <button className="border border-[#C9A96E] text-[#C9A96E] px-8 py-4 rounded-full hover:bg-[#C9A96E] hover:text-white transition">
              Conhecer Tratamentos
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-xl">
            <Stat value="500+" label="Pacientes" />
            <Stat value="98%" label="Satisfação" />
            <Stat value="12+" label="Tecnologias" />
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative h-[700px] flex items-center justify-center"
        >
          {/* Orb */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 4, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity
            }}
            className="w-[380px] h-[380px] rounded-full bg-gradient-to-br from-[#DFC198] to-[#C9A96E] shadow-2xl blur-[1px]"
          />

          {/* Center Glass Card */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute w-[430px] rounded-[36px] bg-white/55 backdrop-blur-2xl border border-white/60 shadow-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="text-[#C9A96E]" />
              <p className="font-semibold">Beauty AI Analysis</p>
            </div>

            <div className="space-y-6">
              <Metric label="Naturalidade" value={96} />
              <Metric label="Precisão IA" value={99} />
              <Metric label="Performance" value={94} />
            </div>
          </motion.div>

          {/* Floating cards */}
          <FloatingCard
            icon={<ShieldCheck size={20} />}
            text="Procedimentos seguros"
            className="top-20 left-0"
          />

          <FloatingCard
            icon={<ScanFace size={20} />}
            text="Análise Facial IA"
            className="bottom-20 right-0"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  value,
  label
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl bg-white/70 backdrop-blur-xl shadow-lg p-5 text-center">
      <h3 className="text-2xl font-bold text-[#C9A96E]">{value}</h3>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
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
      <div className="flex justify-between mb-2">
        <span>{label}</span>
        <span className="font-semibold">{value}%</span>
      </div>

      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.4 }}
          className="h-full bg-[#C9A96E]"
        />
      </div>
    </div>
  );
}

function FloatingCard({
  icon,
  text,
  className
}: {
  icon: React.ReactNode;
  text: string;
  className: string;
}) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
      className={`absolute ${className} bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3`}
    >
      <div className="text-[#C9A96E]">{icon}</div>
      <p className="font-medium">{text}</p>
    </motion.div>
  );
}