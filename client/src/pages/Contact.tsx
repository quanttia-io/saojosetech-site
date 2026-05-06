import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { MapPin, ArrowRight } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = `Olá! Meu nome é ${formData.name}. Telefone: ${formData.phone}. Email: ${formData.email}. Serviço de interesse: ${formData.service}. Mensagem: ${formData.message}`;
    const whatsappUrl = `https://wa.me/5585985831474?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <h1 className="hero-title mb-6">Entre em Contato</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Fale conosco e receba uma avaliação gratuita de segurança para sua residência ou empresa
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="feature-card">
              <h2 className="text-2xl font-bold mb-4">Fale Conosco por WhatsApp</h2>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Nome *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="(85) 98583-1474"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">
                    Serviço de Interesse
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="alarme">Sistema de Alarmes</option>
                    <option value="cameras">Sistema de Câmeras de Segurança - HD</option>
                    <option value="cerca">Proteção Perimetral Super-Cerca Elétrica</option>
                    <option value="portao">Instalação de Motor de Portão</option>
                    <option value="acesso">Controle de Acesso</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="Descreva sua necessidade..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent text-primary px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                  {!isSubmitting && <ArrowRight size={18} />}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="feature-card">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  Endereço
                </h3>
                <p className="text-muted-foreground mb-4">
                  Rua Martinho Rodrigues 1301<br />
                  Fátima, CE 60.411-280<br />
                  Brasil
                </p>
                <a
                  href="https://www.google.com/maps/search/Rua+Martinho+Rodrigues+1301,+F%C3%A1tima,+CE+60411-280"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent text-primary px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors font-semibold text-sm"
                >
                  <MapPin size={16} />
                  Ver no Google Maps
                </a>
              </div>

              <div className="feature-card">
                <h3 className="text-xl font-semibold mb-4">Informações de Contato</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Telefone</p>
                    <a href="tel:+5585985831474" className="text-lg font-semibold text-accent hover:text-accent/80">
                      (85) 98583-1474
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <a href="mailto:teuryliladaka@gmail.com" className="text-lg font-semibold text-accent hover:text-accent/80">
                      teuryliladaka@gmail.com
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Instagram</p>
                    <a href="https://www.instagram.com/saojosetech._" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-accent hover:text-accent/80">
                      @saojosetech._
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-8">Nossa Localização</h2>
          <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.578945678901!2d-38.5!3d-3.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c0a1b2c3d4e5f6g%3A0x1a2b3c4d5e6f7g8h!2sRua%20Martinho%20Rodrigues%201301%2C%20F%C3%A1tima%2C%20CE%2060411-280!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton phoneNumber="5585985831474" />
    </div>
  );
}
