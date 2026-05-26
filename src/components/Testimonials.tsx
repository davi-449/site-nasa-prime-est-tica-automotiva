import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Ricardo Silva",
      text: "O melhor polimento que já vi em Mauá. O carro saiu da Nasa Prime parecendo novo, com um brilho que impressiona. Atendimento nota 10!",
      car: "BMW 320i"
    },
    {
      name: "Ana Oliveira",
      text: "Fiz a higienização interna e a vitrificação. O cuidado com os detalhes é absurdo. Recomendo muito para quem gosta de cuidar do carro.",
      car: "Volvo XC40"
    },
    {
      name: "Marcos Pereira",
      text: "Excelente localização e serviço impecável. O rating 5 estrelas é mais do que merecido. Equipe extremamente profissional.",
      car: "Porsche Macan"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-prime-black">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-1 mb-4"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-yellow-500 fill-yellow-500" size={24} />
            ))}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
            O QUE NOSSOS <span className="text-prime-blue">CLIENTES</span> DIZEM
          </h2>
          <p className="text-prime-slate text-lg">Rating 5/5 baseado na experiência real de quem confia no nosso trabalho.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-prime-gray border border-white/5 relative"
            >
              <Quote className="text-prime-blue/20 absolute top-8 right-8" size={48} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="text-yellow-500 fill-yellow-500" size={16} />
                ))}
              </div>
              <p className="text-prime-silver italic mb-8 relative z-10">"{review.text}"</p>
              <div>
                <h4 className="font-bold text-white">{review.name}</h4>
                <p className="text-prime-blue text-sm">{review.car}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
