import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Croissant, MessageCircle, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function Contato() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast.error("Erro ao enviar mensagem. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappNumber = "5511999999999";
  const whatsappMessage = encodeURIComponent(
    "Olá! Gostaria de fazer um pedido ou tirar algumas dúvidas sobre os produtos."
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <header className="sticky top-0 z-50 bg-white border-b border-amber-100 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl text-amber-900 hover:text-amber-700">
              <Croissant className="w-6 h-6" />
              Padaria Online
            </a>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/produtos">
              <a className="text-amber-900 hover:text-amber-700 font-medium">Produtos</a>
            </Link>
            <Link href="/">
              <a className="text-amber-900 hover:text-amber-700 font-medium">Home</a>
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-amber-900 mb-4 text-center">Entre em Contato</h1>
        <p className="text-center text-amber-800 text-lg mb-12 max-w-2xl mx-auto">
          Tem dúvidas sobre nossos produtos? Quer fazer um pedido especial? Estamos aqui para ajudar!
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="border-green-200 bg-green-50 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-green-200 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-green-900">WhatsApp</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-green-800">
                Envie uma mensagem direto para nosso WhatsApp e receba resposta rápida!
              </p>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Abrir WhatsApp
                </Button>
              </a>
              <p className="text-sm text-green-700 font-semibold">(11) 9999-9999</p>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-blue-200 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-blue-900">Telefone</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-blue-800">
                Ligue para nós e fale diretamente com nossa equipe.
              </p>
              <a href="tel:+5511999999999">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <Phone className="w-4 h-4 mr-2" />
                  Ligar
                </Button>
              </a>
              <p className="text-sm text-blue-700 font-semibold">(11) 9999-9999</p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-purple-900">Email</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-purple-800">
                Envie um email com suas dúvidas ou sugestões.
              </p>
              <a href="mailto:contato@padaria.com.br">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  <Mail className="w-4 h-4 mr-2" />
                  Enviar Email
                </Button>
              </a>
              <p className="text-sm text-purple-700 font-semibold">contato@padaria.com.br</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="border-amber-100">
            <CardHeader>
              <CardTitle className="text-amber-900">Envie uma Mensagem</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-amber-900 mb-2">
                    Nome *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Seu nome"
                    className="border-amber-200 focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-amber-900 mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seu@email.com"
                    className="border-amber-200 focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-amber-900 mb-2">
                    Telefone (Opcional)
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(11) 9999-9999"
                    className="border-amber-200 focus:border-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-amber-900 mb-2">
                    Mensagem *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Escreva sua mensagem aqui..."
                    className="border-amber-200 focus:border-amber-500"
                    rows={5}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-amber-100">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-amber-600" />
                  <CardTitle className="text-amber-900">Localização</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-amber-800 mb-4">
                  Rua das Flores, 123
                  <br />
                  São Paulo - SP, 01234-567
                  <br />
                  Brasil
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 hover:text-amber-700 font-semibold"
                >
                  Ver no Google Maps →
                </a>
              </CardContent>
            </Card>

            <Card className="border-amber-100">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-600" />
                  <CardTitle className="text-amber-900">Horário de Funcionamento</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-amber-800">
                  <div className="flex justify-between">
                    <span>Segunda a Sexta:</span>
                    <span className="font-semibold">6:00 - 19:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sábado:</span>
                    <span className="font-semibold">6:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domingo:</span>
                    <span className="font-semibold">Fechado</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
