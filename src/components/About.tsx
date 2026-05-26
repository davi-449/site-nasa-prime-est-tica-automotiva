import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-prime-gray overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="https://placehold.co/800x1000/09090B/2563EB?text=Nasa+Prime+Maua" 
                alt="Equipe Nasa Prime" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-prime-blue/20 blur-[100px] -z-10"></div>
            <div className="absolute -top-6 -left-6 w-64 h-64 bg-prime-blue/10 blur-[80px] -z-10"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <span className="text-prime-blue font-bold tracking-widest uppercase text-sm mb-4 block">A Nossa História</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-8 leading-tight">
              Paixão por Detalhes, <br />
              Compromisso com a <span className="text-prime-blue">Perfeição</span>.
            </h2>
            <p className="text-prime-slate text-lg mb-8 leading-relaxed">
              A Nasa Prime nasceu do desejo de elevar o padrão da estética automotiva em Mauá. Não somos apenas um lava-rápido; somos um centro de cuidado especializado onde cada veículo é tratado como uma joia única.
            </p>
            <p className="text-prime-slate text-lg mb-10 leading-relaxed">
              Localizados na Vila Assis Brasil, combinamos anos de experiência com os produtos mais tecnológicos do mundo para entregar um resultado que supera as expectativas dos proprietários mais exigentes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-prime-blue/10 rounded-lg text-prime-blue">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Qualidade</h4>
                  <p className="text-prime-slate text-sm">Padrão rigoroso em cada processo.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-prime-blue/10 rounded-lg text-prime-blue">
                  <Zap size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Tecnologia</h4>
                  <p className="text-prime-slate text-sm">Equipamentos e produtos de ponta.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
