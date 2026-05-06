import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Home, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <div className="flex-grow flex items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-accent mb-4">404</h1>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Página não encontrada
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Desculpe, a página que você está procurando não existe ou foi removida.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <a className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold">
                <Home size={20} />
                Voltar para Home
              </a>
            </Link>
            <a
              href="https://wa.me/5511999999999?text=Olá, gostaria de saber mais sobre segurança eletrônica"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/5 transition-colors font-semibold"
            >
              Falar no WhatsApp
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
