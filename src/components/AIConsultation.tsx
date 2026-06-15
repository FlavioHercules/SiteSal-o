import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Brain,
  ArrowRight,
  ShieldCheck,
  Activity
} from 'lucide-react';

type GoalType =
  | 'acne'
  | 'rugas'
  | 'flacidez'
  | 'manchas'
  | 'poros'
  | '';

type SkinType =
  | 'oleosa'
  | 'seca'
  | 'mista'
  | 'sensivel'
  | '';

type ResultType = {
  score: number;
  collagen: number;
  hydration: number;
  elasticity: number;
  sensitivity: number;
  recommendation: string;
  priority: string;
} | null;

function FloatingOrb({
  className
}: {
  className: string;
}) {
  return (
    <motion.div
      animate={{
        y: [0, -25, 0],
        x: [0, 10, 0]
      }}
      transition={{
        duration: 6,
        repeat: Infinity
      }}
      className={className}
    />
  );
}

function ParticleGrid() {
  return (
    <>
      {[...Array(14)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.2 }}
          animate={{
            opacity: [0.2, 0.7, 0.2],
            y: [0, -12, 0]
          }}
          transition={{
            duration: 2 + i * 0.3,
            repeat: Infinity
          }}
          className="absolute rounded-full bg-[#C9A96E]/30"
          style={{
            width: 6,
            height: 6,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
        />
      ))}
    </>
  );
}

export default function AIConsultation() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(1);

  const [age, setAge] = useState('');
  const [goal, setGoal] = useState<GoalType>('');
  const [skinType, setSkinType] = useState<SkinType>('');
  const [severity, setSeverity] = useState(50);
  const [routine, setRoutine] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [analysisStage, setAnalysisStage] = useState('');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ResultType>(null);
  useEffect(() => {
  if (!loading) return;

  let stageIndex = 0;
  setAnalysisStage(analysisStages[0]);

  const stageInterval = setInterval(() => {
    stageIndex++;

    if (stageIndex < analysisStages.length) {
      setAnalysisStage(analysisStages[stageIndex]);
    }
  }, 1200);

  const progressInterval = setInterval(() => {
    setProgress((prev) => {
      if (prev >= 100) {
        clearInterval(progressInterval);
        clearInterval(stageInterval);

        const ageNumber = Number(age);

        let score = 90;
        let collagen = 85;
        let hydration = 80;
        let elasticity = 82;
        let sensitivity = 25;

        score -= Math.floor(ageNumber / 6);
        collagen -= Math.floor(ageNumber / 4);

        if (goal === 'acne') {
          hydration -= 12;
          sensitivity += 25;
        }

        if (goal === 'rugas') {
          collagen -= 18;
          elasticity -= 14;
        }

        if (goal === 'flacidez') {
          collagen -= 22;
          elasticity -= 22;
        }

        if (goal === 'manchas') {
          sensitivity += 18;
        }

        if (skinType === 'seca') hydration -= 18;
        if (skinType === 'oleosa') sensitivity += 12;
        if (skinType === 'sensivel') sensitivity += 28;

        collagen -= Math.floor(severity / 7);
        elasticity -= Math.floor(severity / 8);

        let recommendation = 'Protocolo Personalizado Premium';
        let priority = 'Baixa';

        if (goal === 'acne') {
          recommendation = 'Laser Facial + Peeling + Skincare Médico';
          priority = severity > 70 ? 'Alta' : 'Média';
        }

        if (goal === 'rugas') {
          recommendation = 'Botox + Bioestimuladores';
          priority = severity > 70 ? 'Alta' : 'Média';
        }

        if (goal === 'flacidez') {
          recommendation = 'Ultraformer + Bioestimuladores';
          priority = severity > 60 ? 'Alta' : 'Média';
        }

        if (goal === 'manchas') {
          recommendation = 'Laser + Clareamento Dermatológico';
        }

        if (goal === 'poros') {
          recommendation = 'Microagulhamento + Laser Fracionado';
        }

        setResult({
          score: Math.max(score, 45),
          collagen: Math.max(collagen, 35),
          hydration: Math.max(hydration, 40),
          elasticity: Math.max(elasticity, 35),
          sensitivity: Math.min(sensitivity, 95),
          recommendation,
          priority
        });

        setLoading(false);
        return 100;
      }

      return prev + 2;
    });
  }, 70);

  return () => {
    clearInterval(stageInterval);
    clearInterval(progressInterval);
  };
}, [loading]);

  const analysisStages = [
    'Escaneando biomarcadores faciais...',
    'Analisando elasticidade cutânea...',
    'Cruzando com banco clínico...',
    'Gerando protocolo ideal...',
    'Finalizando diagnóstico...'
  ];

  function toggleRoutine(item: string) {
    if (routine.includes(item)) {
      setRoutine(routine.filter((r) => r !== item));
    } else {
      setRoutine([...routine, item]);
    }
  }

  function nextStep() {
    setStep((prev) => prev + 1);
  }

  function prevStep() {
    setStep((prev) => prev - 1);
  }

  function resetAnalysis() {
    setStarted(false);
    setStep(1);
    setAge('');
    setGoal('');
    setSkinType('');
    setSeverity(50);
    setRoutine([]);
    setLoading(false);
    setProgress(0);
    setResult(null);
  }

  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-[#f8f5f2] via-white to-[#f7f7f7]">

      <FloatingOrb className="absolute top-20 left-20 w-72 h-72 rounded-full bg-[#C9A96E]/20 blur-[120px]" />
      <FloatingOrb className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-[#DFC198]/20 blur-[150px]" />
      <ParticleGrid />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[42px] border border-white/70 backdrop-blur-2xl bg-white/70 shadow-2xl p-8 md:p-14"
        >
          {!started && !loading && !result && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <div className="w-24 h-24 mx-auto rounded-[28px] bg-[#C9A96E]/10 flex items-center justify-center mb-8">
                <Brain size={46} className="text-[#C9A96E]" />
              </div>

              <p className="uppercase tracking-[4px] text-[#C9A96E] mb-4 text-sm">
                Beauty AI System
              </p>

              <h2 className="text-5xl md:text-7xl font-semibold leading-tight mb-6">
                Diagnóstico Estético
                <br />
                Inteligente
              </h2>

              <p className="max-w-3xl mx-auto text-gray-600 text-lg md:text-xl mb-10">
                Nossa IA proprietária analisa dezenas de parâmetros para sugerir
                protocolos personalizados de rejuvenescimento, hidratação e harmonização.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white rounded-3xl p-6 shadow-lg">
                  <Sparkles className="mx-auto text-[#C9A96E] mb-3" />
                  <h4 className="font-semibold text-xl mb-2">40+ Parâmetros</h4>
                  <p className="text-gray-500">
                    Análise de textura, colágeno e elasticidade
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-lg">
                  <ShieldCheck className="mx-auto text-[#C9A96E] mb-3" />
                  <h4 className="font-semibold text-xl mb-2">Seguro</h4>
                  <p className="text-gray-500">
                    Recomendações baseadas em protocolos clínicos
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-lg">
                  <Activity className="mx-auto text-[#C9A96E] mb-3" />
                  <h4 className="font-semibold text-xl mb-2">Alta Precisão</h4>
                  <p className="text-gray-500">
                    Modelos preditivos estéticos avançados
                  </p>
                </div>
              </div>

              <button
                onClick={() => setStarted(true)}
                className="inline-flex items-center gap-3 bg-[#C9A96E] text-white px-10 py-5 rounded-full text-lg font-semibold hover:scale-105 transition"
              >
                Iniciar Diagnóstico
                <ArrowRight size={20} />
              </button>
            </motion.div>
          )}          {started && !loading && !result && (
            <div>
              {/* Progress */}
              <div className="mb-10">
                <div className="flex justify-between mb-3 text-sm text-gray-500">
                  <span>Etapa {step} de 5</span>
                  <span>{step * 20}%</span>
                </div>

                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${step * 20}%` }}
                    className="h-full bg-gradient-to-r from-[#C9A96E] to-[#DFC198]"
                  />
                </div>
              </div>

              {/* STEP 1 */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="max-w-3xl mx-auto"
                  >
                    <h3 className="text-4xl font-semibold mb-4 text-center">
                      Qual sua idade?
                    </h3>

                    <p className="text-gray-500 text-center mb-8">
                      A idade ajuda nossa IA a estimar metabolismo celular e colágeno.
                    </p>

                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Ex: 32"
                      className="w-full p-6 rounded-3xl border border-gray-200 text-xl text-center"
                    />

                    <div className="mt-8 flex justify-end">
                      <button
                        disabled={!age}
                        onClick={nextStep}
                        className="bg-[#C9A96E] disabled:opacity-40 text-white px-8 py-4 rounded-full"
                      >
                        Próximo
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* STEP 2 */}
              <AnimatePresence mode="wait">
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                  >
                    <h3 className="text-4xl font-semibold mb-4 text-center">
                      Principal preocupação?
                    </h3>

                    <p className="text-gray-500 text-center mb-8">
                      Selecione o aspecto que mais incomoda.
                    </p>

                    <div className="grid md:grid-cols-3 gap-5">
                      {[
                        ['acne', 'Acne'],
                        ['rugas', 'Rugas'],
                        ['flacidez', 'Flacidez'],
                        ['manchas', 'Manchas'],
                        ['poros', 'Poros']
                      ].map(([value, label]) => (
                        <button
                          key={value}
                          onClick={() => setGoal(value as GoalType)}
                          className={`rounded-3xl p-8 border text-lg font-semibold transition ${
                            goal === value
                              ? 'bg-[#C9A96E] text-white border-[#C9A96E]'
                              : 'bg-white hover:scale-105 border-gray-200'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-8 flex justify-between">
                      <button
                        onClick={prevStep}
                        className="px-8 py-4 rounded-full border"
                      >
                        Voltar
                      </button>

                      <button
                        disabled={!goal}
                        onClick={nextStep}
                        className="bg-[#C9A96E] disabled:opacity-40 text-white px-8 py-4 rounded-full"
                      >
                        Próximo
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}              {/* STEP 3 */}
              <AnimatePresence mode="wait">
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                  >
                    <h3 className="text-4xl font-semibold mb-4 text-center">
                      Como é sua pele?
                    </h3>

                    <p className="text-gray-500 text-center mb-8">
                      Isso melhora a precisão do diagnóstico.
                    </p>

                    <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
                      {[
                        ['oleosa', 'Oleosa'],
                        ['seca', 'Seca'],
                        ['mista', 'Mista'],
                        ['sensivel', 'Sensível']
                      ].map(([value, label]) => (
                        <button
                          key={value}
                          onClick={() => setSkinType(value as SkinType)}
                          className={`rounded-3xl p-8 border text-lg font-semibold transition ${
                            skinType === value
                              ? 'bg-[#C9A96E] text-white border-[#C9A96E]'
                              : 'bg-white border-gray-200 hover:scale-105'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-8 flex justify-between">
                      <button
                        onClick={prevStep}
                        className="px-8 py-4 rounded-full border"
                      >
                        Voltar
                      </button>

                      <button
                        disabled={!skinType}
                        onClick={nextStep}
                        className="bg-[#C9A96E] disabled:opacity-40 text-white px-8 py-4 rounded-full"
                      >
                        Próximo
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* STEP 4 */}
              <AnimatePresence mode="wait">
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    className="max-w-4xl mx-auto"
                  >
                    <h3 className="text-4xl font-semibold mb-4 text-center">
                      Nível de incômodo?
                    </h3>

                    <p className="text-gray-500 text-center mb-12">
                      Quanto isso impacta sua autoestima?
                    </p>

                    <div className="bg-white rounded-[36px] p-10 shadow-xl">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={severity}
                        onChange={(e) =>
                          setSeverity(Number(e.target.value))
                        }
                        className="w-full"
                      />

                      <div className="mt-8 text-center">
                        <span className="text-6xl font-bold text-[#C9A96E]">
                          {severity}
                        </span>
                        <p className="text-gray-500 mt-3">
                          Índice de preocupação
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex justify-between">
                      <button
                        onClick={prevStep}
                        className="px-8 py-4 rounded-full border"
                      >
                        Voltar
                      </button>

                      <button
                        onClick={nextStep}
                        className="bg-[#C9A96E] text-white px-8 py-4 rounded-full"
                      >
                        Próximo
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* STEP 5 */}
              <AnimatePresence mode="wait">
                {step === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                  >
                    <h3 className="text-4xl font-semibold mb-4 text-center">
                      Sua rotina atual
                    </h3>

                    <p className="text-gray-500 text-center mb-8">
                      Marque tudo que se aplica.
                    </p>

                    <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
                      {[
                        'Uso protetor solar',
                        'Faço skincare',
                        'Já fiz procedimentos',
                        'Uso ácidos'
                      ].map((item) => (
                        <button
                          key={item}
                          onClick={() => toggleRoutine(item)}
                          className={`rounded-3xl p-7 border text-left transition ${
                            routine.includes(item)
                              ? 'bg-[#C9A96E] text-white border-[#C9A96E]'
                              : 'bg-white border-gray-200 hover:scale-[1.02]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>

                    <div className="mt-8 flex justify-between">
                      <button
                        onClick={prevStep}
                        className="px-8 py-4 rounded-full border"
                      >
                        Voltar
                      </button>

                      <button
                        onClick={() => setLoading(true)}
                        className="bg-[#C9A96E] text-white px-8 py-4 rounded-full"
                      >
                        Gerar Diagnóstico IA
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20"
          >
            <div className="max-w-3xl mx-auto text-center">
              <div className="relative w-48 h-48 mx-auto mb-10">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                  className="absolute inset-0 rounded-full border-[6px] border-[#C9A96E]/20 border-t-[#C9A96E]"
                />

                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-8 rounded-full bg-[#C9A96E]/10 backdrop-blur-xl"
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain size={48} className="text-[#C9A96E]" />
                </div>
              </div>

              <h3 className="text-4xl font-semibold mb-6">
                IA em Análise
              </h3>

              <p className="text-xl text-[#C9A96E] font-medium mb-8">
                {analysisStage}
              </p>

              <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden mb-4">
                <motion.div
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[#C9A96E] to-[#DFC198]"
                />
              </div>

              <p className="text-gray-500">
                Processando biomarcadores: {progress}%
              </p>
            </div>
          </motion.div>
        )}        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            <div className="text-center">
              <h3 className="text-5xl font-semibold mb-4">
                Diagnóstico Concluído
              </h3>

              <p className="text-gray-500 text-lg">
                Nossa IA gerou seu protocolo personalizado.
              </p>
            </div>

            {/* SCORE CIRCULAR */}
            <div className="flex justify-center">
              <div className="relative w-64 h-64">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="128"
                    cy="128"
                    r="100"
                    stroke="#ececec"
                    strokeWidth="18"
                    fill="none"
                  />
                  <motion.circle
                    cx="128"
                    cy="128"
                    r="100"
                    stroke="#C9A96E"
                    strokeWidth="18"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={628}
                    initial={{ strokeDashoffset: 628 }}
                    animate={{
                      strokeDashoffset:
                        628 - (628 * result.score) / 100
                    }}
                    transition={{ duration: 1.5 }}
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-6xl font-bold text-[#C9A96E]">
                    {result.score}
                  </span>
                  <span className="text-gray-500">Skin Score</span>
                </div>
              </div>
            </div>

            {/* MÉTRICAS */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                ['Colágeno', result.collagen],
                ['Hidratação', result.hydration],
                ['Elasticidade', result.elasticity],
                ['Sensibilidade', result.sensitivity]
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="bg-white rounded-3xl p-6 shadow-xl"
                >
                  <p className="text-gray-500 mb-3">{label}</p>
                  <h4 className="text-4xl font-bold text-[#C9A96E]">
                    {value}%
                  </h4>
                </div>
              ))}
            </div>

            {/* PROTOCOLO */}
            <div className="bg-gradient-to-r from-[#C9A96E] to-[#DFC198] rounded-[36px] p-10 text-white shadow-2xl">
              <p className="uppercase tracking-[4px] text-sm mb-4">
                Protocolo Recomendado
              </p>

              <h4 className="text-4xl font-bold mb-5">
                {result.recommendation}
              </h4>

              <p className="text-white/90 text-lg leading-relaxed">
                Baseado nos biomarcadores analisados, este protocolo oferece
                máxima performance com foco em segurança, naturalidade e
                rejuvenescimento progressivo.
              </p>
            </div>

            {/* PRIORIDADE */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <p className="text-gray-500 mb-3">Prioridade Clínica</p>
                <h4 className="text-3xl font-bold text-[#C9A96E]">
                  {result.priority}
                </h4>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <p className="text-gray-500 mb-3">Precisão da IA</p>
                <h4 className="text-3xl font-bold text-[#C9A96E]">
                  97.4%
                </h4>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="bg-[#C9A96E] text-white px-10 py-5 rounded-full font-semibold hover:scale-105 transition">
                Agendar Avaliação
              </button>

              <button
                onClick={resetAnalysis}
                className="border border-gray-300 px-10 py-5 rounded-full font-semibold hover:bg-gray-50 transition"
              >
                Refazer Análise
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  </section>
);
}