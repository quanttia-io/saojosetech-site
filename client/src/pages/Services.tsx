import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, ArrowRight, X } from "lucide-react";

export default function Services() {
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
  ];

  const specialServices = [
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

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <h1 className="hero-title mb-6">Nossos Serviços</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Soluções completas de segurança eletrônica adaptadas às suas necessidades
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-20">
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

                <a
                  href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre segurança eletrônica"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-primary px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors font-semibold text-sm w-full"
                >
                  Solicitar Informações
                  <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>

          {/* Special Services - 2 Colunas */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {specialServices.map((service, index) => (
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

                <a
                  href="https://wa.me/5585985831474?text=Olá, gostaria de saber mais sobre segurança eletrônica"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-primary px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors font-semibold text-sm w-full"
                >
                  Solicitar Informações
                  <ArrowRight size={16} />
                </a>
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

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Como Funciona</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Contato", desc: "Entre em contato via WhatsApp ou formulário" },
              { step: "2", title: "Avaliação", desc: "Realizamos avaliação gratuita do local" },
              { step: "3", title: "Orçamento", desc: "Apresentamos proposta personalizada" },
              { step: "4", title: "Instalação", desc: "Instalação profissional e treinamento" },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="feature-card text-center">
                  <div className="w-12 h-12 bg-accent text-primary rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>

                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-accent/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Quer conhecer melhor nossos serviços?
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
