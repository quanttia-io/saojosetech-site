import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Users, Target, Heart, Award } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <h1 className="hero-title mb-4">Sobre a SÃO JOSÉ TECH</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Conheça nossa história, missão e os valores que nos guiam na entrega de soluções de segurança eletrônica
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">Nossa História</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                A minha história começou em 2011 quando fui contratado por uma empresa de segurança eletrônica e ali me tornei um consultor de negócios. De lá para cá venho fazendo muitos projetos e me destacando na empresa.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Em 2023 abri meu próprio negócio onde venho fazendo projetos e consultorias para residências, condomínios e empresas, tudo focado na área de tecnologia e segurança eletrônica.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hoje, com mais de 13 anos de experiência no setor, continuo dedicado a oferecer as melhores soluções de segurança para proteger o que você mais valoriza.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <img
                src="/images/sobre-proprietario.png"
                alt="Teury Queiroz - Sócio-Proprietário"
                className="rounded-lg shadow-xl w-full max-w-sm h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Nossos Pilares</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Missão",
                description: "Oferecer soluções de segurança eletrônica de qualidade, acessíveis e confiáveis para proteger residências, condomínios e empresas na região do Nordeste.",
              },
              {
                icon: Heart,
                title: "Valores",
                description: "Confiança, profissionalismo, inovação e compromisso com a satisfação do cliente. Cada projeto é executado com dedicação e atenção aos detalhes.",
              },
              {
                icon: Award,
                title: "Visão",
                description: "Ser a empresa de referência em segurança eletrônica, reconhecida pela qualidade dos serviços e pela excelência no atendimento ao cliente.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="feature-card">
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Nossa Equipe</h2>

          <div className="max-w-md mx-auto">
            <div className="feature-card text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-16 h-16 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Teury Queiroz</h3>
              <p className="text-accent font-semibold mb-2">Sócio-Proprietário</p>
              <p className="text-muted-foreground mb-4">15 anos no setor</p>
              <p className="text-sm text-muted-foreground">
                Especialista em segurança eletrônica com vasta experiência em projetos residenciais, comerciais e condominiais.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Pronto para conhecer nossos serviços?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Entre em contato e descubra como podemos proteger o que você mais valoriza
          </p>
          <a
            href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre segurança eletrônica"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold"
          >
            Falar no WhatsApp
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton phoneNumber="5585985831474" />
    </div>
  );
}
