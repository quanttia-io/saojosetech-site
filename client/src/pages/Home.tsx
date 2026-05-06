import Navigation from "@/components/Navigation";
import { useState } from "react";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Zap, Shield, TrendingUp, ArrowRight, X } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const mainServices = [
    {
      title: "Sistema de Alarmes",
      description: "Proteção completa com sensores inteligentes",
      benefits: [
        "Sensores de movimento e porta/janela",
        "Notificações instantâneas no celular",
        "Integração com central de monitoramento",
      ],
      image: "/images/alarm-system.jpg",
    },
    {
      title: "Sistema de Câmeras - HD",
      description: "Monitoramento visual em tempo real",
      benefits: [
        "Câmeras HD e 4K Ultra HD",
        "Visão noturna com infravermelho",
        "Acesso remoto via aplicativo",
      ],
      image: "/images/cameras-hd.jpeg",
    },
    {
      title: "Proteção Perimetral - Cerca Elétrica",
      description: "Cerca Elétrica com tecnologia de ponta",
      benefits: [
        "Fios de alta tensão",
        "Isoladores de qualidade",
        "Monitoramento de integridade",
      ],
      image: "/images/electric-fence.jpg",
    },
    {
      title: "Proteção Perimetral - Cerca Concertina",
      description: "Cerca Concertina para máxima segurança",
      benefits: [
        "Arame farpado de alta resistência",
        "Instalação em muros e cercas",
        "Efeito dissuasor imediato",
      ],
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/concertina-fence-N4Wgsu8vFF8sjFL2iLYwk9.webp",
    },
    {
      title: "Motor de Portão",
      description: "Automação com segurança e praticidade",
      benefits: [
        "Motor com tecnologia moderna",
        "Controle remoto sem fio",
        "Sensor de segurança integrado",
      ],
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/gate-motor-azXNysP3DaE2oxgiUzyo3E.webp",
    },
    {
      title: "Controle de Acesso",
      description: "Sistema de acesso biométrico e por carteira",
      benefits: [
        "Reconhecimento de digital",
        "Controle de acesso por carteira",
        "Registro de entrada e saída",
      ],
      image: "/images/controle-acesso.jpeg",
    },
  ];

  const accessControl = {
    title: "Controle de Acesso",
    description: "Sistema de acesso biométrico e por carteira",
    benefits: [
      "Reconhecimento de digital",
      "Controle de acesso por carteira",
      "Registro de entrada e saída",
    ],
    image: "/images/controle-acesso.jpeg",
  };

  const testimonials = [
    {
      name: "João Silva",
      company: "Condomínio Residencial",
      text: "Excelente atendimento e qualidade impecável. A segurança melhorou muito!",
      rating: 5,
    },
    {
      name: "Maria Santos",
      company: "Loja de Eletrônicos",
      text: "Sistema confiável e equipe muito profissional. Recomendo!",
      rating: 5,
    },
    {
      name: "Carlos Oliveira",
      company: "Empresa de Tecnologia",
      text: "Instalação rápida e suporte técnico excelente. Muito satisfeito!",
      rating: 5,
    },
  ];

  const stats = [
    { number: "500+", label: "Clientes Satisfeitos" },
    { number: "13", label: "Anos de Experiência" },
    { number: "100%", label: "Satisfação Garantida" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <h1 className="hero-title mb-4">
              Proteja o que realmente importa com tecnologia de ponta
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Segurança eletrônica profissional com instalação especializada e suporte técnico contínuo.
            </p>
            <div className="mb-10 w-full max-w-2xl">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/hero-sao-jose-tech-Mnc2h8bG2gcDSKiTZhnxip.webp"
                alt="Sistema de Segurança Inteligente"
                className="rounded-lg shadow-xl w-full h-auto object-contain"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre segurança eletrônica"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-primary px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold text-center"
              >
                Falar no WhatsApp
              </a>
              <Link href="/contato" className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/5 transition-colors font-semibold text-center inline-block">
                Solicitar Orçamento
              </Link>
            </div>
          </div>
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

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Nossos Serviços</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Soluções completas de segurança eletrônica para residências, condomínios e empresas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <div key={index} className="feature-card flex flex-col">
                <div
                  className="h-56 mb-6 flex items-center justify-center overflow-hidden rounded-lg bg-secondary/50 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setSelectedImage(service.image)}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>

                <div className="space-y-2 mb-6 flex-grow">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                <Link href="/servicos" className="inline-flex items-center justify-center gap-2 bg-accent text-primary px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors font-semibold text-sm w-full">
                  Saiba mais
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>


        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-screen">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-accent transition-colors"
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage}
              alt="Imagem ampliada"
              className="w-full h-auto max-h-screen object-contain"
            />
          </div>
        </div>
      )}

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12"><strong>Por que nos escolher?</strong></h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Experiência Comprovada",
                description: "Mais de 13 anos atuando no mercado de segurança eletrônica com projetos bem-sucedidos",
              },
              {
                title: "Tecnologia de Ponta",
                description: "Equipamentos de qualidade e sistemas modernos para máxima proteção",
              },
              {
                title: "Atendimento Personalizado",
                description: "Consultoria especializada adaptada às necessidades específicas de cada cliente",
              },
              {
                title: "Instalação Profissional",
                description: "Equipe treinada e certificada para garantir instalação de qualidade",
              },
              {
                title: "Suporte Técnico Dedicado",
                description: "Assistência técnica disponível para resolver qualquer dúvida ou problema",
              },
              {
                title: "Preços Competitivos",
                description: "Orçamentos transparentes e sem surpresas, com melhor custo-benefício",
              },
            ].map((item, index) => (
              <div key={index} className="feature-card">
                <h3 className="text-lg font-semibold mb-3 text-accent">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">O que nossos clientes dizem</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Confira os depoimentos de clientes satisfeitos com nossos serviços
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="feature-card">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent text-xl">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-3 italic text-sm">"{testimonial.text}"</p>
                <div className="border-t border-border pt-3">
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Pronto para proteger seu patrimônio?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Fale com nossos especialistas na região do Nordeste e receba uma avaliação gratuita
          </p>
          <a
            href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre segurança eletrônica"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold"
          >
            Falar no WhatsApp
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton phoneNumber="5585985831474" />
    </div>
  );
}
