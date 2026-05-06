import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ArrowRight } from "lucide-react";

const clients = [
  { name: "Cerâmica Caucaia", image: "/clientes/ceramica-caucaia.jpeg" },
  { name: "Dragão dos Parafusos", image: "/clientes/dragao-parafusos.jpg" },
  { name: "Boama Alimentos", image: "/clientes/boama-alimentos.jpg" },
  { name: "Centec", image: "/clientes/centec.jpg" },
  { name: "Comunidade Católica Shalom", image: "/clientes/shalom.jpg" },
  { name: "Conecta Construtora", image: "/clientes/conecta.png" },
  { name: "GNLlink", image: "/clientes/gnllink.png" },
];

const stats = [
  { number: "500+", label: "Clientes Satisfeitos" },
  { number: "13+", label: "Anos de Experiência" },
  { number: "7+", label: "Empresas Parceiras" },
];

export default function Clients() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <h1 className="hero-title mb-4">Clientes Satisfeitos</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Confiança de empresas líderes em segurança eletrônica na região do Nordeste
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-5xl md:text-6xl font-bold mb-2">{stat.number}</p>
                <p className="text-lg md:text-xl opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Logos Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Nossos Clientes</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Empresas que confiam na SÃO JOSÉ TECH para proteger seus patrimônios
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {clients.map((client, index) => (
              <div
                key={index}
                className="feature-card flex flex-col items-center justify-center gap-3 min-h-[160px]"
              >
                <img
                  src={client.image}
                  alt={client.name}
                  className="max-h-20 max-w-full object-contain"
                />
                <p className="text-sm font-medium text-center text-muted-foreground leading-tight">
                  {client.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Confie em soluções de segurança eletrônica que funcionam
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Junte-se aos nossos clientes satisfeitos e proteja o que mais importa
          </p>
          <a
            href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre segurança eletrônica"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold"
          >
            Solicitar Orçamento Agora
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton phoneNumber="5585985831474" />
    </div>
  );
}
