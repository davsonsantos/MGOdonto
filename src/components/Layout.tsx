"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle, ArrowUp } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#" },
    { name: "Sobre", href: "#sobre" },
    { name: "Tratamentos", href: "#tratamentos" },
    { name: "Resultados", href: "#resultados" },
    { name: "Avaliações", href: "#avaliacoes" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="#" className="flex items-center gap-2">
          <div className="flex flex-col">
            <span className={`font-poppins font-bold leading-none transition-all ${isScrolled ? 'text-[var(--color-primary)] text-xl' : 'text-[var(--color-primary)] text-2xl'}`}>MG</span>
            <span className={`text-[10px] tracking-widest font-medium ${isScrolled ? 'text-[var(--color-text-sec)]' : 'text-[var(--color-text-main)]'}`}>ODONTOLOGIA</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-[var(--color-primary)] ${
                isScrolled ? "text-[var(--color-text-main)]" : "text-[var(--color-text-main)]"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/5592992900284"
            target="_blank"
            rel="noopener noreferrer"
            className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
              isScrolled
                ? "bg-[var(--color-primary)] text-white hover:bg-opacity-90 shadow-lg shadow-[var(--color-primary)]/30"
                : "bg-[var(--color-primary)] text-white hover:bg-opacity-90 shadow-lg shadow-[var(--color-primary)]/30"
            }`}
          >
            Agendar
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="text-[var(--color-text-main)]" />
          ) : (
            <Menu className="text-[var(--color-text-main)]" />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[var(--color-text-main)] font-medium py-2 border-b border-gray-100"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/5592992900284"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[var(--color-primary)] text-white text-center py-3 rounded-full font-medium mt-2"
              >
                Agendar Consulta
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[var(--color-text-main)] text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="font-poppins font-bold text-2xl text-white">MG</span>
              <span className="text-xs tracking-widest font-medium text-[var(--color-green-light)]">ODONTOLOGIA</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Clínica e estética de alto padrão focada em atendimento humanizado e excelência em resultados.
            </p>
          </div>
          
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-[var(--color-primary)] mt-1">📍</span>
                <span>Edifício Empire Center<br/>Av. Constantino Nery, 2789<br/>Chapada, Manaus - AM</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[var(--color-primary)]">📞</span>
                <span>(92) 99290-0284</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Horários</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex justify-between">
                <span>Seg - Sex:</span>
                <span>08:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sábado:</span>
                <span>08:00 - 12:00</span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Domingo:</span>
                <span>Fechado</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="#sobre" className="hover:text-[var(--color-primary)] transition-colors">Sobre Nós</Link></li>
              <li><Link href="#tratamentos" className="hover:text-[var(--color-primary)] transition-colors">Tratamentos</Link></li>
              <li><Link href="#faq" className="hover:text-[var(--color-primary)] transition-colors">Dúvidas Frequentes</Link></li>
              <li><a href="https://wa.me/5592992900284" target="_blank" className="hover:text-[var(--color-primary)] transition-colors">Fale no WhatsApp</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} MG Odontologia. Todos os direitos reservados.
          </p>
          <div className="text-xs text-gray-500">
            Design e Tecnologia Premium
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingButtons() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="w-12 h-12 bg-white text-[var(--color-text-main)] rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-100"
            aria-label="Voltar ao topo"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        href="https://wa.me/5592992900284"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg shadow-[#25D366]/30 flex items-center justify-center hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.a>
    </div>
  );
}
