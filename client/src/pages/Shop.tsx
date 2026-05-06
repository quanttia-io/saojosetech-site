import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ShoppingCart, ArrowRight } from "lucide-react";

export default function Shop() {
  const products = [
    {
      id: 1,
      name: "Kit Câmera CFTV 4K",
      description: "2 câmeras 4K Ultra HD com DVR 1TB e cabos",
      price: "R$ 1.899,00",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/cftv-cameras-showcase-nmqQgmcCWHApy2nDvBxqo3.webp",
    },
    {
      id: 2,
      name: "Sistema de Alarme Inteligente",
      description: "Central + 4 sensores + 2 controles remotos",
      price: "R$ 1.299,00",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/alarm-system-control-DA6A9Up4utFkBERJiMizXe.webp",
    },
    {
      id: 3,
      name: "Controle de Acesso Biométrico",
      description: "Leitor biométrico + cartão + teclado",
      price: "R$ 2.499,00",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/access-control-modern-edjLyEKH45paRxviX7EnVe.webp",
    },
    {
      id: 4,
      name: "Cerca Elétrica Kit Completo",
      description: "Fios, isoladores, sinalizadores e transformador",
      price: "R$ 899,00",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/hero-security-banner-JrQu8ebZTgPPCJZazUv4Nf.webp",
    },
    {
      id: 5,
      name: "Videoporteiro Inteligente",
      description: "Câmera HD + monitor + controle remoto",
      price: "R$ 1.599,00",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/cftv-cameras-showcase-nmqQgmcCWHApy2nDvBxqo3.webp",
    },
    {
      id: 6,
      name: "Câmera Dome 2MP",
      description: "Câmera dome com visão noturna 30m",
      price: "R$ 399,00",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/alarm-system-control-DA6A9Up4utFkBERJiMizXe.webp",
    },
    {
      id: 7,
      name: "Sensor de Movimento PIR",
      description: "Sensor de movimento com alcance 12m",
      price: "R$ 149,00",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/access-control-modern-edjLyEKH45paRxviX7EnVe.webp",
    },
    {
      id: 8,
      name: "Fonte Nobreak 1000VA",
      description: "Nobreak com bateria para sistemas de segurança",
      price: "R$ 599,00",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663343635944/PR866epxeLHhyQMMAJVjA3/hero-security-banner-JrQu8ebZTgPPCJZazUv4Nf.webp",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <h1 className="hero-title mb-6">Loja de Produtos</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Equipamentos de segurança eletrônica de qualidade profissional
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="feature-card flex flex-col">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-grow">
                  {product.description}
                </p>
                <div className="border-t border-border pt-4 mb-4">
                  <p className="text-2xl font-bold text-accent">{product.price}</p>
                </div>
                <a
                  href={`https://wa.me/5511999999999?text=Olá, gostaria de comprar o produto: ${product.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors font-semibold text-center flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={18} />
                  Comprar via WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Frete Grátis",
                description: "Em compras acima de R$ 500 na região de São Paulo",
              },
              {
                title: "Garantia",
                description: "Todos os produtos com garantia de 12 meses",
              },
              {
                title: "Suporte",
                description: "Atendimento técnico para dúvidas sobre produtos",
              },
            ].map((item, index) => (
              <div key={index} className="feature-card text-center">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Não encontrou o produto que procura?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Consulte nossos especialistas para soluções personalizadas
          </p>
          <a
            href="https://wa.me/5511999999999?text=Olá, gostaria de consultar sobre produtos de segurança"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold"
          >
            Falar com Especialista
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
