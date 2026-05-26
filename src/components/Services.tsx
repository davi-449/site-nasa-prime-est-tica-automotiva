import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Polimento Técnico",
      description: "Remoção de riscos e restauração do brilho original da pintura com técnicas avançadas.",
      image: "https://placehold.co/600x400/18181B/2563EB?text=Polimento+Tecnico",
      features: ["Correção de pintura", "Brilho intenso", "Proteção básica"]
    },
    {
      title: "Vitrificação Cerâmica",
      description: "Proteção de alta durabilidade contra agentes externos e brilho hidrofóbico superior.",
      image: "https://placehold.co/600x400/18181B/2563EB?text=Vitrificacao",
      features: ["Duração de até 3 anos", "Fácil limpeza", "Proteção UV"]
    },
    {
      title: "Higienização Interna",
      description: "Limpeza profunda de estofados, painéis e carpetes com eliminação de bactérias.",
      image: "https://placehold.co/600x400/18181B/2563EB?text=Higienizacao",
      features: ["Oxi-sanitização", "Limpeza de couro", "Remoção de manchas"]
    },
    {
      title: "Lavagem Detalhada",
      description: "Cuidado minucioso em cada detalhe, incluindo motor, rodas e caixas de roda.",
      image: "https://placehold.co/600x400/18181B/2563EB?text=Lavagem+Detallhada",
      features: ["Pincéis de detalhamento", "Cera premium", "Limpeza de motor"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-prime-black">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6"
          >
            NOSSOS <span className="text-prime-blue">SERVIÇOS</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-prime-slate text-lg max-w-2xl mx-auto"
          >
            Soluções completas para manter seu veículo sempre impecável e protegido.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-prime-gray border border-white/5 hover:border-prime-blue/30 transition-all duration-500"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-prime-slate mb-6 line-clamp-2">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-prime-silver">
                      <CheckCircle2 size={16} className="text-prime-blue" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a 
                  href="https://wa.me/5547996250405" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-prime-blue font-bold hover:underline"
                >
                  Consultar Valor <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Helper for the icon in the link
const ArrowRight = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);

export default Services;
