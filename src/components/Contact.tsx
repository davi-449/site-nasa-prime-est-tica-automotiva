import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, MessageSquare, Clock, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
  const address = "R. Augusto Bueno, 186 - Vila Assis Brasil, Mauá - SP, 09370-340";
  const phone = "47 99625-0405";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=-23.677485,-46.465233";

  return (
    <section id="contact" className="py-24 bg-prime-gray">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-8">
              ESTAMOS <br />
              <span className="text-prime-blue">À SUA ESPERA</span>
            </h2>
            <p className="text-prime-slate text-lg mb-10">
              Pronto para dar ao seu carro o tratamento Prime? Entre em contato ou visite nossa unidade em Mauá.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="p-4 bg-prime-blue/10 rounded-2xl text-prime-blue shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xl mb-2">Endereço</h4>
                  <p className="text-prime-slate leading-relaxed mb-3">{address}</p>
                  <a 
                    href={mapsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-prime-blue font-bold hover:underline"
                  >
                    Ver no Google Maps <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-4 bg-prime-blue/10 rounded-2xl text-prime-blue shrink-0">
                  <MessageSquare size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xl mb-2">WhatsApp</h4>
                  <p className="text-prime-slate text-lg mb-3">{phone}</p>
                  <a 
                    href="https://wa.me/5547996250405" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-primary py-2 px-6"
                  >
                    Iniciar Conversa
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-4 bg-prime-blue/10 rounded-2xl text-prime-blue shrink-0">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xl mb-2">Horário de Funcionamento</h4>
                  <p className="text-prime-slate">Segunda a Sábado: 08:00 às 18:00</p>
                  <p className="text-prime-slate">Domingo: Fechado</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 min-h-[400px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative"
          >
            <div className="absolute inset-0 bg-prime-black/20 z-10 pointer-events-none"></div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.5513!2d-46.465233!3d-23.677485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce695...:0x...!2sNASA%20PRIME!5e0!3m2!1spt-BR!2sbr!4v123456789" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Nasa Prime"
              className="grayscale brightness-50 contrast-125"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
