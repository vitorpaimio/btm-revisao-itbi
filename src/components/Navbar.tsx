import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Problema', href: '#problema' },
    { name: 'Seus Direitos', href: '#direitos' },
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black text-white py-4 shadow-lg' : 'bg-transparent text-white py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo / Brand Name */}
        <div className="flex items-center">
          <img src="/assets/logos/logo-btm-branco.png" alt="BTM Advogados" className="h-16 w-auto object-contain" />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest hover:text-gray-400 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contato"
            className={`border px-6 py-2 text-sm uppercase tracking-widest transition-all duration-300 ${isScrolled
                ? 'border-white hover:bg-white hover:text-black'
                : 'border-white hover:bg-white hover:text-black'
              }`}
          >
            Solicitar Análise
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-black text-white absolute w-full top-full left-0 py-8 px-6 flex flex-col space-y-4 border-t border-gray-800 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-serif"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;