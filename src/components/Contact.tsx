import { motion } from 'framer-motion';
import { Phone, MapPin, Camera, MessageCircle } from 'lucide-react';

export default function Contact() {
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
            Contato
          </p>

          <h2 className="text-5xl md:text-6xl mb-6">
            Agende sua avaliação
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Entre em contato e descubra o protocolo ideal para você.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Informações */}
          <div className="space-y-6">
            <div className="bg-[#F8F5F2] p-6 rounded-3xl flex gap-4">
              <MessageCircle className="text-[#C9A96E]" />
              <div>
                <h3 className="font-semibold text-xl">WhatsApp</h3>
                <p className="text-gray-600">(74) 99999-9999</p>
              </div>
            </div>

            <div className="bg-[#F8F5F2] p-6 rounded-3xl flex gap-4">
              <Phone className="text-[#C9A96E]" />
              <div>
                <h3 className="font-semibold text-xl">Telefone</h3>
                <p className="text-gray-600">(74) 3333-3333</p>
              </div>
            </div>

            <div className="bg-[#F8F5F2] p-6 rounded-3xl flex gap-4">
              <Camera className="text-[#C9A96E]" />
              <div>
                <h3 className="font-semibold text-xl">Instagram</h3>
                <p className="text-gray-600">@clinicapremium</p>
              </div>
            </div>

            <div className="bg-[#F8F5F2] p-6 rounded-3xl flex gap-4">
              <MapPin className="text-[#C9A96E]" />
              <div>
                <h3 className="font-semibold text-xl">Endereço</h3>
                <p className="text-gray-600">
                  Av. Exemplo, 123 — Centro
                </p>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <form className="bg-[#F8F5F2] rounded-[32px] p-8 shadow-lg space-y-5">
            <input
              type="text"
              placeholder="Seu nome"
              className="w-full p-4 rounded-2xl border outline-none"
            />

            <input
              type="tel"
              placeholder="Telefone"
              className="w-full p-4 rounded-2xl border outline-none"
            />

            <select className="w-full p-4 rounded-2xl border outline-none">
              <option>Procedimento de interesse</option>
              <option>Toxina Botulínica</option>
              <option>Ultraformer</option>
              <option>Laser Facial</option>
            </select>

            <textarea
              rows={5}
              placeholder="Mensagem"
              className="w-full p-4 rounded-2xl border outline-none resize-none"
            />

            <button className="w-full bg-[#C9A96E] text-white py-4 rounded-full hover:scale-[1.02] transition">
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}