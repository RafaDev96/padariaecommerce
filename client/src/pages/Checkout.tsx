import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Croissant, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";

interface OrderData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  paymentMethod: "pix" | "card";
  notes: string;
}

export default function Checkout() {
  const { user, isAuthenticated } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState<OrderData>({
    customerName: user?.name || "",
    customerEmail: user?.email || "",
    customerPhone: "",
    paymentMethod: "pix",
    notes: "",
  });

  // Mock cart total - será substituído por dados reais
  const cartTotal = 8900; // R$ 89.00

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentMethodChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethod: value as "pix" | "card",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerName || !formData.customerEmail || !formData.customerPhone) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    setIsProcessing(true);

    try {
      // Simular processamento de pagamento
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success("Pedido criado com sucesso! Redirecionando para pagamento...");

      // Aqui seria integrado com Stripe
      // Por enquanto, redireciona para página de confirmação
      setTimeout(() => {
        window.location.href = "/confirmacao";
      }, 1500);
    } catch (error) {
      toast.error("Erro ao processar o pedido. Tente novamente.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isAuthenticated) {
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
          </div>
        </header>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-amber-900 mb-4">Faça Login para Continuar</h1>
          <p className="text-amber-800 mb-6">Você precisa estar autenticado para finalizar a compra.</p>
          <Link href="/">
            <a className="inline-block">
              <Button className="bg-amber-600 hover:bg-amber-700">Voltar para Home</Button>
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-amber-100 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl text-amber-900 hover:text-amber-700">
              <Croissant className="w-6 h-6" />
              Padaria Online
            </a>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Link href="/carrinho">
          <a className="flex items-center gap-2 text-amber-600 hover:text-amber-700 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Carrinho
          </a>
        </Link>

        <h1 className="text-3xl font-bold text-amber-900 mb-8">Finalizar Compra</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Customer Information */}
              <Card className="border-amber-100">
                <CardHeader>
                  <CardTitle className="text-amber-900">Informações Pessoais</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="customerName" className="text-amber-900">
                      Nome Completo *
                    </Label>
                    <Input
                      id="customerName"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleInputChange}
                      placeholder="Seu nome"
                      className="border-amber-200 focus:border-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="customerEmail" className="text-amber-900">
                      Email *
                    </Label>
                    <Input
                      id="customerEmail"
                      name="customerEmail"
                      type="email"
                      value={formData.customerEmail}
                      onChange={handleInputChange}
                      placeholder="seu@email.com"
                      className="border-amber-200 focus:border-amber-500"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="customerPhone" className="text-amber-900">
                      Telefone/WhatsApp *
                    </Label>
                    <Input
                      id="customerPhone"
                      name="customerPhone"
                      value={formData.customerPhone}
                      onChange={handleInputChange}
                      placeholder="(11) 99999-9999"
                      className="border-amber-200 focus:border-amber-500"
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="border-amber-100">
                <CardHeader>
                  <CardTitle className="text-amber-900">Método de Pagamento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RadioGroup value={formData.paymentMethod} onValueChange={handlePaymentMethodChange}>
                    <div className="flex items-center space-x-2 p-4 border border-amber-200 rounded-lg hover:bg-amber-50 cursor-pointer">
                      <RadioGroupItem value="pix" id="pix" />
                      <Label htmlFor="pix" className="flex-1 cursor-pointer">
                        <div className="font-semibold text-amber-900">Pix</div>
                        <div className="text-sm text-amber-700">Pagamento instantâneo via Pix</div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border border-amber-200 rounded-lg hover:bg-amber-50 cursor-pointer">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex-1 cursor-pointer">
                        <div className="font-semibold text-amber-900">Cartão de Crédito/Débito</div>
                        <div className="text-sm text-amber-700">Visa, Mastercard e outras bandeiras</div>
                      </Label>
                    </div>
                  </RadioGroup>

                  {formData.paymentMethod === "pix" && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
                      <p className="font-semibold mb-2">Como funciona o Pix:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Você receberá um código QR ou chave Pix</li>
                        <li>Abra seu app bancário e escaneie o código</li>
                        <li>Confirme o pagamento em sua conta</li>
                        <li>Seu pedido será confirmado automaticamente</li>
                      </ul>
                    </div>
                  )}

                  {formData.paymentMethod === "card" && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
                      <p className="font-semibold mb-2">Segurança do Cartão:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Seus dados são processados de forma segura pelo Stripe</li>
                        <li>Suportamos Visa, Mastercard e American Express</li>
                        <li>Você pode parcelar em até 12x</li>
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Additional Notes */}
              <Card className="border-amber-100">
                <CardHeader>
                  <CardTitle className="text-amber-900">Observações (Opcional)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Adicione observações sobre seu pedido (ex: preferências de entrega, alergias, etc.)"
                    className="border-amber-200 focus:border-amber-500"
                    rows={4}
                  />
                </CardContent>
              </Card>

              <Button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-6 text-lg"
              >
                {isProcessing ? "Processando..." : "Confirmar e Pagar"}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="border-amber-100 sticky top-24">
              <CardHeader>
                <CardTitle className="text-amber-900">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 pb-4 border-b border-amber-200">
                  <div className="flex justify-between text-sm text-amber-800">
                    <span>Pão Francês (2x)</span>
                    <span>R$ 24,00</span>
                  </div>
                  <div className="flex justify-between text-sm text-amber-800">
                    <span>Cuca de Banana (1x)</span>
                    <span>R$ 32,00</span>
                  </div>
                  <div className="flex justify-between text-sm text-amber-800">
                    <span>Pastel de Queijo (5x)</span>
                    <span>R$ 40,00</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-amber-800">
                    <span>Subtotal:</span>
                    <span>R$ {(cartTotal / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-amber-800">
                    <span>Taxa de Serviço (5%):</span>
                    <span>R$ {((cartTotal * 0.05) / 100).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-amber-200 pt-2 flex justify-between font-bold text-lg text-amber-900">
                    <span>Total:</span>
                    <span>R$ {((cartTotal * 1.05) / 100).toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded text-sm text-green-800">
                  <p className="font-semibold mb-2">✓ Entrega Rápida</p>
                  <p>Receba no mesmo dia na região!</p>
                </div>

                <div className="bg-amber-50 p-4 rounded text-sm text-amber-800">
                  <p className="font-semibold mb-2">🔒 Pagamento Seguro</p>
                  <p>Seus dados são protegidos pelo Stripe</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
