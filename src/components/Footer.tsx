import React from 'react';
import { Shield, Instagram, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-prime-black pt-20 pb-10 border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-prime-blue rounded flex items-center justify-center">
                <Shield className="text-white" size={20} />
              </div>
              <span className="text-xl font-display font-extrabold tracking-tighter text-white">
                NASA<span className="text-prime-blue">PRIME</span>
              </span>
            </div>
            <p className="text-prime-slate text-sm leading-relaxed mb-6">
              A maior referência em estética automotiva de alto padrão em Mauá e região. Cuidado, tecnologia e brilho incomparável.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-prime-gray flex items-center justify-center text-prime-silver hover:bg-prime-blue hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-prime-gray flex items-center justify-center text-prime-silver hover:bg-prime-blue hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-prime-gray flex items-center justify-center text-prime-silver hover:bg-prime-blue hover:text-white transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-prime-slate hover:text-prime-blue transition-colors text-sm">Início</a></li>
              <li><a href="#services" className="text-prime-slate hover:text-prime-blue transition-colors text-sm">Serviços</a></li>
              <li><a href="#about" className="text-prime-slate hover:text-prime-blue transition-colors text-sm">Sobre Nós</a></li>
              <li><a href="#testimonials" className="text-prime-slate hover:text-prime-blue transition-colors text-sm">Depoimentos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Serviços</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-prime-slate hover:text-prime-blue transition-colors text-sm">Polimento Técnico</a></li>
              <li><a href="#services" className="text-prime-slate hover:text-prime-blue transition-colors text-sm">Vitrificação</a></li>
              <li><a href="#services" className="text-prime-slate hover:text-prime-blue transition-colors text-sm">Higienização</a></li>
              <li><a href="#services" className="text-prime-slate hover:text-prime-blue transition-colors text-sm">Lavagem Detalhada</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Localização</h4>
            <p className="text-prime-slate text-sm leading-relaxed">
              R. Augusto Bueno, 186 <br />
              Vila Assis Brasil, Mauá - SP <br />
              CEP: 09370-340
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-prime-slate text-xs text-center">
            &copy; {new Date().getFullYear()} Nasa Prime - Estética Automotiva. Todos os direitos reservados.
          </p>
          <p className="text-prime-slate text-[10px] uppercase tracking-widest">
            Design & Code by Elite Agency
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
