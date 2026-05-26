import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2560"
          alt="Luxury Car Detailing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-prime-black/80 via-prime-black/60 to-prime-black"></div>
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase bg-prime-blue/20 text-prime-blue border border-prime-blue/30 rounded-full">
            ESTÉTICA AUTOMOTIVA PREMIUM EM MAUÁ
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-white mb-6 leading-tight">
            A EXCELÊNCIA QUE <br />
            <span className="text-prime-blue">SEU VEÍCULO</span> MERECE
          </h1>
          <p className="max-w-2xl mx-auto text-prime-slate text-lg md:text-xl mb-10 leading-relaxed">
            Cuidado obsessivo aos detalhes, tecnologia de ponta e resultados inigualáveis. Transformamos seu carro em uma obra de arte sobre rodas na Nasa Prime.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#services" className="btn-primary w-full sm:w-auto">
              Nossos Serviços <ArrowRight size={20} />
            </a>
            <a href="https://wa.me/5547996250405" target="_blank" rel="noopener noreferrer" className="btn-secondary w-full sm:w-auto">
              Falar no WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-prime-slate"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
