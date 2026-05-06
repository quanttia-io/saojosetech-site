import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-2">SÃO JOSÉ TECH</h3>
            <p className="text-xs text-accent mb-4">COM LTDA</p>
            <p className="text-sm opacity-90 mb-4">
              Soluções completas de segurança eletrônica com tecnologia de ponta para sua família e negócio.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/saojosetech._" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:opacity-80 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="hover:opacity-80 transition-opacity">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/clientes" className="hover:opacity-80 transition-opacity">
                  Clientes
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:opacity-80 transition-opacity">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:opacity-80 transition-opacity">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre Sistema de Alarmes" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity cursor-pointer">Sistema de Alarmes</a>
              </li>
              <li>
                <a href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre CFTV (Câmeras)" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity cursor-pointer">CFTV (Câmeras)</a>
              </li>
              <li>
                <a href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre Controle de Acesso" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity cursor-pointer">Controle de Acesso</a>
              </li>
              <li>
                <a href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre Cercas Elétricas" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity cursor-pointer">Cercas Elétricas</a>
              </li>
              <li>
                <a href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre Cercas Concertinas" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity cursor-pointer">Cercas Concertinas</a>
              </li>
              <li>
                <a href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre Portaria Remota" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity cursor-pointer">Portaria Remota</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone size={18} className="mt-1 flex-shrink-0" />
              <div>
                <p>(85) 98583-1474</p>
              </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={18} className="mt-1 flex-shrink-0" />
                <p>teuryliladaka@gmail.com</p>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <p>Rua Martinho Rodrigues 1301</p>
                <p>Fátima, CE 60.411-280</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; {currentYear} SecureElec. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-80 transition-opacity">
                Política de Privacidade
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                Termos de Serviço
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
