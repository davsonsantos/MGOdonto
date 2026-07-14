"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Shield, Heart, Clock, Sparkles, CheckCircle2, ChevronDown, ChevronRight, Check, MessageCircle } from "lucide-react";

// Shared Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/hero_clinic.jpg"
          alt="Clínica Moderna e Dra. Monique"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/50 to-transparent md:from-white/80 md:via-white/40 md:to-transparent" />
      </div>

      <div className="container relative z-10 px-6 mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-[var(--color-primary)]/20 text-[var(--color-primary)] font-medium text-sm mb-6 shadow-sm">
            <Sparkles size={16} />
            <span>Odontologia de Excelência</span>
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-poppins font-semibold text-[var(--color-text-main)] leading-tight mb-6">
            Cuidando do seu sorriso com <span className="text-[var(--color-primary)]">excelência, carinho</span> e tecnologia.
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg text-[var(--color-text-sec)] mb-10 leading-relaxed max-w-lg">
            Na MG Odontologia Clínica e Estética você encontra atendimento humanizado, tratamentos personalizados e uma experiência acolhedora desde a primeira consulta.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
            <a href="https://wa.me/5592992900284" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-[var(--color-primary)] text-white rounded-full font-medium text-center shadow-lg shadow-[var(--color-primary)]/30 hover:-translate-y-1 transition-transform flex items-center justify-center gap-2">
              Agendar Consulta <ChevronRight size={18} />
            </a>
            <a href="#tratamentos" className="px-8 py-4 bg-white text-[var(--color-text-main)] border border-gray-200 rounded-full font-medium text-center hover:bg-gray-50 transition-colors flex items-center justify-center">
              Conhecer Tratamentos
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <span className="font-semibold text-[var(--color-text-main)]">4.8</span>
              <span className="text-sm text-[var(--color-text-sec)]">no Google</span>
            </div>
            <div className="h-6 w-px bg-gray-300" />
            <div className="text-sm text-[var(--color-text-sec)]">
              <span className="font-semibold text-[var(--color-text-main)]">+2k</span> Pacientes Satisfeitos
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
      >
        <ChevronDown className="text-[var(--color-text-sec)]" />
      </motion.div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="py-24 bg-[var(--color-background)]">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/dra_monique.jpg"
              alt="Dra. Monique"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-black/10" />
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/50">
              <h3 className="font-poppins font-semibold text-xl text-[var(--color-text-main)]">Dra. Monique</h3>
              <p className="text-[var(--color-primary)] text-sm font-medium mb-2">Cirurgiã-Dentista</p>
              <p className="text-sm text-[var(--color-text-sec)]">Especialista em transformar sorrisos com segurança, conforto e excelência clínica.</p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span variants={fadeUp} className="text-[var(--color-primary)] font-semibold tracking-wider text-sm uppercase">Sobre a Clínica</motion.span>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-poppins font-semibold text-[var(--color-text-main)] mt-4 mb-6 leading-tight">
              Acolhimento e tecnologia para o seu melhor sorriso
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[var(--color-text-sec)] text-lg mb-8 leading-relaxed">
              Nosso propósito vai muito além da estética. Cuidamos da sua saúde bucal de forma integral, respeitando suas necessidades em um ambiente planejado para o seu absoluto conforto.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                { icon: Heart, text: "Atendimento Personalizado e Humanizado" },
                { icon: Shield, text: "Segurança e Excelência Clínica" },
                { icon: Sparkles, text: "Especialistas em Odontologia Estética" },
                { icon: CheckCircle2, text: "Materiais de Alto Padrão" }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-details)] flex items-center justify-center shrink-0">
                    <item.icon size={20} className="text-[var(--color-primary)]" />
                  </div>
                  <span className="font-medium text-[var(--color-text-main)] mt-2">{item.text}</span>
                </motion.div>
              ))}
            </div>
            
            <motion.a variants={fadeUp} href="https://wa.me/5592992900284" className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-text-main)] text-white rounded-full font-medium hover:bg-black transition-colors">
              Falar com a Dra. Monique
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Differentials() {
  const items = [
    { title: "Humanização", desc: "Seu conforto e bem-estar vêm em primeiro lugar.", icon: Heart },
    { title: "Tecnologia", desc: "Equipamentos modernos para diagnósticos precisos.", icon: Sparkles },
    { title: "Ambiente", desc: "Um espaço pensado para você relaxar e se sentir bem.", icon: Star },
    { title: "Planejamento", desc: "Cada sorriso é único, cada tratamento também.", icon: CheckCircle2 },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-green-light)] rounded-full mix-blend-multiply filter blur-[100px] opacity-50 -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-details)] rounded-full mix-blend-multiply filter blur-[100px] opacity-70 translate-y-1/4 -translate-x-1/4" />

      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[var(--color-primary)] font-semibold tracking-wider text-sm uppercase">Diferenciais</span>
          <h2 className="text-3xl md:text-5xl font-poppins font-semibold text-[var(--color-text-main)] mt-4">Por que escolher a MG Odontologia?</h2>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {items.map((item, i) => (
            <motion.div 
              key={i} 
              variants={fadeUp}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl bg-white border border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] text-center transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto bg-[var(--color-details)] rounded-2xl flex items-center justify-center mb-6 text-[var(--color-primary)]">
                <item.icon size={32} strokeWidth={1.5} />
              </div>
              <h4 className="font-poppins font-semibold text-xl text-[var(--color-text-main)] mb-3">{item.title}</h4>
              <p className="text-[var(--color-text-sec)] text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Treatments() {
  const treatments = [
    { title: "Lentes de Contato", desc: "Sorriso perfeito e alinhado com finas lâminas de porcelana de alta resistência.", img: "/dental_veneers.jpg" },
    { title: "Clareamento Dental", desc: "Técnicas seguras e modernas para um sorriso mais branco e iluminado.", img: "/dental_veneers.jpg" },
    { title: "Implantes Dentários", desc: "Recupere a função mastigatória e a estética com implantes seguros e duradouros.", img: "/clinic_room.jpg" },
    { title: "Clínica Geral", desc: "Prevenção, limpezas e restaurações para manter sua saúde bucal impecável.", img: "/clinic_reception.jpg" },
  ];

  return (
    <section id="tratamentos" className="py-24 bg-[var(--color-background)]">
      <div className="container px-6 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[var(--color-primary)] font-semibold tracking-wider text-sm uppercase">Especialidades</span>
            <h2 className="text-3xl md:text-5xl font-poppins font-semibold text-[var(--color-text-main)] mt-4">Tratamentos Premium</h2>
            <p className="text-[var(--color-text-sec)] mt-4 text-lg">Soluções completas e personalizadas para a saúde e beleza do seu sorriso.</p>
          </div>
          <a href="https://wa.me/5592992900284" className="hidden md:inline-flex items-center gap-2 text-[var(--color-primary)] font-medium hover:text-[var(--color-text-main)] transition-colors">
            Ver todos os tratamentos <ChevronRight size={20} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {treatments.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative rounded-3xl overflow-hidden bg-white shadow-sm border border-gray-100 flex flex-col sm:flex-row h-full"
            >
              <div className="relative h-64 sm:h-auto sm:w-2/5 overflow-hidden">
                <Image src={t.img} alt={t.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-8 sm:w-3/5 flex flex-col justify-center">
                <h3 className="font-poppins font-semibold text-2xl text-[var(--color-text-main)] mb-3">{t.title}</h3>
                <p className="text-[var(--color-text-sec)] mb-6">{t.desc}</p>
                <a href="https://wa.me/5592992900284" className="mt-auto inline-flex items-center gap-2 text-[var(--color-primary)] font-medium group-hover:translate-x-2 transition-transform w-fit">
                  Saiba Mais <ChevronRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { num: "01", title: "Agendamento", desc: "Fale conosco pelo WhatsApp e escolha o melhor horário." },
    { num: "02", title: "Avaliação", desc: "Consulta detalhada para entender seus desejos e necessidades." },
    { num: "03", title: "Planejamento", desc: "Criação de um plano de tratamento exclusivo e digital." },
    { num: "04", title: "Tratamento", desc: "Execução com excelência, conforto e tecnologia avançada." },
    { num: "05", title: "Novo Sorriso", desc: "Seu sorriso transformado com saúde e estética impecável." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-poppins font-semibold text-[var(--color-text-main)]">A Jornada do seu Sorriso</h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
          
          <div className="flex flex-col md:flex-row justify-between relative z-10 gap-10 md:gap-4">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-row md:flex-col items-center md:text-center gap-6 md:gap-4 relative group"
              >
                <div className="w-16 h-16 rounded-full bg-white border-2 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center font-poppins font-bold text-xl shadow-lg transition-transform group-hover:scale-110 shrink-0">
                  {step.num}
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-lg text-[var(--color-text-main)] mb-2">{step.title}</h4>
                  <p className="text-sm text-[var(--color-text-sec)] max-w-[150px] mx-auto">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const images = [
    "/hero_clinic.jpg",
    "/reception.jpg",
    "/clinic_room.jpg",
    "/dra_monique.jpg"
  ];

  return (
    <section className="py-24 bg-[var(--color-background)]">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[var(--color-primary)] font-semibold tracking-wider text-sm uppercase">Nossa Estrutura</span>
          <h2 className="text-3xl md:text-5xl font-poppins font-semibold text-[var(--color-text-main)] mt-4">Conheça a Clínica</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${i === 0 || i === 3 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square sm:aspect-auto'}`}
              style={{ minHeight: '300px' }}
            >
              <Image src={img} alt="Ambiente da Clínica" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  const reviews = [
    { name: "Mariana S.", text: "Dra. Monique foi extremamente atenciosa e passou toda segurança que eu precisava. O ambiente é maravilhoso!" },
    { name: "Ricardo G.", text: "Ambiente aconchegante, limpo e atendimento espetacular. Recomendo de olhos fechados." },
    { name: "Fernanda L.", text: "Excelente profissional. Clínica organizada e muito agradável. Meu sorriso ficou perfeito com as lentes." },
  ];

  return (
    <section id="avaliacoes" className="py-24 bg-white">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center text-yellow-400 mb-4">
            {[1,2,3,4,5].map(i => <Star key={i} size={24} fill="currentColor" />)}
          </div>
          <h2 className="text-3xl md:text-5xl font-poppins font-semibold text-[var(--color-text-main)]">Avaliações 5 Estrelas</h2>
          <p className="text-[var(--color-text-sec)] mt-4">O que dizem os pacientes que transformaram seus sorrisos conosco.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-[var(--color-background)] p-8 rounded-3xl border border-gray-100 shadow-sm relative"
            >
              <div className="flex text-yellow-400 mb-6">
                {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
              </div>
              <p className="text-[var(--color-text-sec)] italic mb-6 leading-relaxed">"{r.text}"</p>
              <div className="font-poppins font-semibold text-[var(--color-text-main)] flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-sm">{r.name.charAt(0)}</div>
                {r.name}
              </div>
              <div className="absolute top-8 right-8 text-[var(--color-primary)] opacity-20">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M14.017 21L16.411 14.181C16.594 13.687 16.733 13.255 16.828 12.885C16.924 12.505 16.971 12.158 16.971 11.844C16.971 11.088 16.697 10.453 16.149 9.938C15.61 9.414 14.938 9.152 14.133 9.152C13.805 9.152 13.481 9.214 13.161 9.338C12.841 9.452 12.545 9.614 12.274 9.824L12.012 8.527C12.43 8.08 12.924 7.71 13.495 7.417C14.066 7.124 14.733 6.978 15.495 6.978C16.819 6.978 17.866 7.425 18.638 8.319C19.41 9.214 19.795 10.384 19.795 11.83C19.795 12.505 19.676 13.251 19.438 14.066L16.666 21H14.017ZM6.35035 21L8.74457 14.181C8.92742 13.687 9.06647 13.255 9.16171 12.885C9.25695 12.505 9.30457 12.158 9.30457 11.844C9.30457 11.088 9.03076 10.453 8.48311 9.938C7.94499 9.414 7.27356 9.152 6.46882 9.152C6.14025 9.152 5.81643 9.214 5.49738 9.338C5.17833 9.452 4.88167 9.614 4.61024 9.824L4.34833 8.527C4.76738 8.08 5.2612 7.71 5.83021 7.417C6.39923 7.124 7.0659 6.978 7.82875 6.978C9.15256 6.978 10.199 7.425 10.9708 8.319C11.7425 9.214 12.1284 10.384 12.1284 11.83C12.1284 12.505 12.0094 13.251 11.7713 14.066L9.00424 21H6.35035Z"/></svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const faqs = [
    { q: "Como agendar uma avaliação?", a: "Você pode agendar facilmente clicando em qualquer botão do WhatsApp no site. Nossa equipe responderá prontamente para marcar o melhor horário." },
    { q: "Quais tratamentos a clínica realiza?", a: "Realizamos desde clínica geral (prevenção, limpezas) até estética avançada, como Lentes de Contato Dental, clareamento, implantes e reabilitação oral." },
    { q: "Aceita plano de saúde ou convênio?", a: "Atendemos na modalidade particular para garantir o mais alto padrão de qualidade, materiais premium e tempo dedicado exclusivamente a você. Emitimos nota fiscal para reembolso." },
    { q: "Quanto tempo dura um clareamento?", a: "O tempo varia de acordo com a técnica escolhida (laser ou caseiro) e a resposta de cada paciente, mas geralmente os resultados são vistos em poucas sessões." },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[var(--color-background)]">
      <div className="container px-6 mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-poppins font-semibold text-[var(--color-text-main)]">Dúvidas Frequentes</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
            >
              <button 
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full px-8 py-6 text-left flex justify-between items-center font-poppins font-medium text-[var(--color-text-main)] focus:outline-none"
              >
                {faq.q}
                <ChevronDown className={`transition-transform duration-300 text-[var(--color-primary)] ${openIdx === i ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`px-8 overflow-hidden transition-all duration-300 ${openIdx === i ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-[var(--color-text-sec)]">{faq.a}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="py-24 bg-[var(--color-details)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-secondary)] rounded-full mix-blend-multiply opacity-30 filter blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-primary)] rounded-full mix-blend-multiply opacity-20 filter blur-3xl" />
      
      <div className="container px-6 mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-white/60 backdrop-blur-xl p-12 rounded-[3rem] shadow-xl border border-white"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-semibold text-[var(--color-text-main)] mb-6 leading-tight">
            Seu novo sorriso começa <span className="text-[var(--color-primary)]">hoje.</span>
          </h2>
          <p className="text-lg text-[var(--color-text-sec)] mb-10 max-w-xl mx-auto">
            Agende sua avaliação com a Dra. Monique e descubra como a odontologia de alto padrão pode transformar sua autoestima e qualidade de vida.
          </p>
          <a 
            href="https://wa.me/5592992900284" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-[var(--color-primary)] text-white text-lg font-medium rounded-full shadow-lg shadow-[var(--color-primary)]/40 hover:-translate-y-1 hover:shadow-xl transition-all"
          >
            <MessageCircle size={24} />
            Agendar pelo WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
