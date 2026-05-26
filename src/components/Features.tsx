import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Trophy, Timer } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Star className="text-prime-blue" size={32} />,
      title: "Rating 5 Estrelas",
      description: "Excelência comprovada pelos nossos clientes em Mauá."
    },
    {
      icon: <ShieldCheck className="text-prime-blue" size={32} />,
      title: "Proteção Garantida",
      description: "Utilizamos as melhores marcas e tecnologias do mercado."
    },
    {
      icon: <Trophy className="text-prime-blue" size={32} />,
      title: "Especialistas Prime",
      description: "Equipe altamente treinada para cuidar do seu patrimônio."
    },
    {
      icon: <Timer className="text-prime-blue" size={32} />,
      title: "Atenção aos Detalhes",
      description: "Cada curva e fresta recebe o cuidado que merece."
    }
  ];

  return (
    <section className="py-20 bg-prime-black border-y border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-prime-gray border border-white/5 hover:border-prime-blue/30 transition-all duration-300"
            >
              <div className="mb-5 p-4 rounded-xl bg-prime-blue/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-prime-slate text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
