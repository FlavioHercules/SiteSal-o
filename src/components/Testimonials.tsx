import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Mariana Silva',
    image:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
    text:
      'Atendimento impecável. O resultado ficou extremamente natural e sofisticado.'
  },
  {
    name: 'Fernanda Costa',
    image:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
    text:
      'A melhor experiência estética que já tive. Clínica linda e equipe excepcional.'
  },
  {
    name: 'Juliana Alves',
    image:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
    text:
      'A análise com IA e o atendimento personalizado me impressionaram muito.'
  }
];

type Testimonial = {
  name: string;
  image: string;
  text: string;
};

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const next = () => {
    setIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  // AUTOPLAY (mais estável)
  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [paused]);

  const prevIndex =
    index === 0 ? testimonials.length - 1 : index - 1;

  const nextIndex =
    index === testimonials.length - 1 ? 0 : index + 1;

  return (
    <section className="py-32 bg-[#F8F5F2] overflow-hidden relative">
      {/* Background glow */}
      <div className="absolute left-20 top-20 w-72 h-72 bg-[#C9A96E]/20 blur-[120px] rounded-full" />
      <div className="absolute right-20 bottom-20 w-96 h-96 bg-[#DFC198]/20 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[4px] text-[#C9A96E] text-sm mb-4">
            Depoimentos
          </p>

          <h2 className="text-5xl md:text-6xl mb-6">
            O que nossas clientes dizem
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Resultados reais e experiências memoráveis.
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative flex items-center justify-center min-h-[420px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Card esquerda */}
          <div className="hidden lg:block absolute left-0 scale-90 opacity-40 blur-[3px]">
            <TestimonialCard testimonial={testimonials[prevIndex]} />
          </div>

          {/* Card principal */}
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, x: 60 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -60 }}
              transition={{ duration: 0.45 }}
              className="z-20"
            >
              <TestimonialCard
                testimonial={testimonials[index]}
                main
              />
            </motion.div>
          </AnimatePresence>

          {/* Card direita */}
          <div className="hidden lg:block absolute right-0 scale-90 opacity-40 blur-[3px]">
            <TestimonialCard testimonial={testimonials[nextIndex]} />
          </div>
        </div>

        {/* Setas */}
        <div className="flex justify-center gap-5 mt-10">
          <button
            onClick={prev}
            className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={next}
            className="w-14 h-14 rounded-full bg-[#C9A96E] text-white shadow-lg flex items-center justify-center hover:scale-110 transition"
          >
            <ChevronRight />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-3 rounded-full transition-all ${
                index === i
                  ? 'w-8 bg-[#C9A96E]'
                  : 'w-3 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  main = false
}: {
  testimonial: Testimonial;
  main?: boolean;
}) {
  return (
    <div
      className={`bg-white/80 backdrop-blur-xl rounded-[36px] p-8 md:p-10 shadow-2xl ${
        main ? 'w-[700px]' : 'w-[420px]'
      }`}
    >
      <div className="flex gap-1 mb-5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className="fill-[#C9A96E] text-[#C9A96E]"
          />
        ))}
      </div>

      <p className="text-gray-600 text-lg leading-relaxed mb-8">
        "{testimonial.text}"
      </p>

      <div className="flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>
          <h4 className="font-semibold text-xl">
            {testimonial.name}
          </h4>
          <p className="text-gray-500 text-sm">
            Cliente Premium
          </p>
        </div>
      </div>
    </div>
  );
}