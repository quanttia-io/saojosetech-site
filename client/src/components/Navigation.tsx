import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/servicos", label: "Serviços" },
    { href: "/clientes", label: "Clientes" },
    { href: "/sobre", label: "Sobre" },
    { href: "/contato", label: "Contato" },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-30">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-primary hover:text-primary/80 transition-colors">
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/logo-sao-jose-tech-8awvzQswtJpWYvg5SUwFF5.webp" alt="SÃO JOSÉ TECH" className="h-10 w-auto" />
            <div className="hidden sm:block">
              <div className="text-sm font-bold leading-none">SÃO JOSÉ</div>
              <div className="text-xs text-accent">TECH COM LTDA</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-foreground hover:text-primary transition-colors font-medium">
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre segurança eletrônica"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-primary px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors font-medium"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block py-2 text-foreground hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre segurança eletrônica"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 bg-accent text-primary px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors font-medium text-center"
            >
              WhatsApp
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
