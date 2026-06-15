import { motion } from 'framer-motion';
import { Eye, Gem, Target, Award, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section
      id="sobre"
      className="py-32 bg-white relative overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute top-20 right-20 w-[420px] h-[420px] rounded-full bg-[#C9A96E]/10 blur-[160px]" />
      <div className="absolute bottom-20 left-20 w-[320px] h-[320px] rounded-full bg-[#DFC198]/20 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] text-sm mb-4">
            Sobre Nós
          </p>

          <h2 className="text-5xl md:text-7xl leading-tight mb-8">
            Estética elevada ao nível da
            <span className="block text-[#C9A96E]">excelência</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-2xl">
            Nossa clínica nasceu para redefinir a estética premium,
            combinando ciência, tecnologia e sensibilidade artística.
            Cada protocolo é desenhado para respeitar sua individualidade
            e realçar sua beleza natural com sofisticação.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Stat value="500+" label="Pacientes" />
            <Stat value="98%" label="Satisfação" />
            <Stat value="12+" label="Tecnologias" />
            <Stat value="7+" label="Anos" />
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="space-y-5">
            <InfoCard
              icon={<Target size={24} />}
              title="Missão"
              text="Oferecer tratamentos premium com segurança, excelência clínica e resultados naturais."
            />

            <InfoCard
              icon={<Eye size={24} />}
              title="Visão"
              text="Ser referência em estética avançada e inovação tecnológica."
            />

            <InfoCard
              icon={<Gem size={24} />}
              title="Valores"
              text="Ética, sofisticação, naturalidade e personalização em cada detalhe."
            />
          </div>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3"
          >
            <Award className="text-[#C9A96E]" />
            <span className="font-semibold">Premium Care</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3"
          >
            <Sparkles className="text-[#C9A96E]" />
            <span className="font-semibold">Beauty AI</span>
          </motion.div>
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
    <div className="bg-white/80 backdrop-blur-xl shadow-lg rounded-3xl p-5 text-center border border-[#C9A96E]/10">
      <h3 className="text-3xl font-bold text-[#C9A96E]">
        {value}
      </h3>
      <p className="text-gray-500 text-sm mt-1">
        {label}
      </p>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  text
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="rounded-[32px] bg-white/70 backdrop-blur-xl border border-[#C9A96E]/10 shadow-xl p-7 flex gap-5"
    >
      <div className="w-14 h-14 rounded-2xl bg-[#C9A96E]/10 flex items-center justify-center text-[#C9A96E] shrink-0">
        {icon}
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-2">
          {title}
        </h3>

        <p className="text-gray-600 leading-relaxed">
          {text}
        </p>
      </div>
    </motion.div>
  );
}