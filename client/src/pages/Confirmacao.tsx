import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Croissant, CheckCircle, Copy } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function Confirmacao() {
  const pixKey = "00020126360014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-426614174000520400005303986540510.005802BR5913Fulano de Tal6009SAO PAULO62410503***63041D3D";
  const orderId = "PED-2024-001234";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    toast.success("Chave Pix copiada!");
  };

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

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-amber-900 mb-2">Pedido Criado com Sucesso!</h1>
            <p className="text-amber-800 text-lg">
              Seu pedido foi recebido e está aguardando o pagamento.
            </p>
          </div>

          {/* Order Details */}
          <Card className="border-amber-100 mb-6">
            <CardHeader>
              <CardTitle className="text-amber-900">Detalhes do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-amber-700 font-semibold">Número do Pedido</p>
                  <p className="text-lg text-amber-900">{orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-amber-700 font-semibold">Status</p>
                  <p className="text-lg text-yellow-600 font-semibold">Aguardando Pagamento</p>
                </div>
                <div>
                  <p className="text-sm text-amber-700 font-semibold">Data do Pedido</p>
                  <p className="text-lg text-amber-900">{new Date().toLocaleDateString("pt-BR")}</p>
                </div>
                <div>
                  <p className="text-sm text-amber-700 font-semibold">Valor Total</p>
                  <p className="text-lg text-amber-900 font-bold">R$ 93,45</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Instructions - Pix */}
          <Card className="border-blue-200 bg-blue-50 mb-6">
            <CardHeader>
              <CardTitle className="text-blue-900">Instruções de Pagamento - Pix</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white p-6 rounded-lg border-2 border-blue-200 text-center">
                <p className="text-sm text-blue-700 mb-4">Escaneie o código QR abaixo com seu app bancário:</p>
                <div className="bg-gradient-to-br from-blue-100 to-blue-50 w-48 h-48 mx-auto flex items-center justify-center rounded-lg">
                  <p className="text-blue-400 text-center">
                    [QR Code Pix]<br />
                    <span className="text-xs">Imagem do QR Code</span>
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-blue-900 font-semibold">Ou copie a chave Pix:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={pixKey}
                    readOnly
                    className="flex-1 px-4 py-2 border border-blue-200 rounded-lg text-sm bg-white text-blue-900"
                  />
                  <Button
                    onClick={handleCopyPix}
                    variant="outline"
                    className="border-blue-300 text-blue-600 hover:bg-blue-50"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="bg-blue-100 p-4 rounded-lg text-sm text-blue-900">
                <p className="font-semibold mb-2">Próximos passos:</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Abra seu app bancário</li>
                  <li>Escaneie o QR code ou cole a chave Pix</li>
                  <li>Confirme o pagamento de R$ 93,45</li>
                  <li>Seu pedido será confirmado automaticamente</li>
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="border-amber-100 mb-6">
            <CardHeader>
              <CardTitle className="text-amber-900">Itens do Pedido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-amber-200">
                  <div>
                    <p className="font-semibold text-amber-900">Pão Francês</p>
                    <p className="text-sm text-amber-700">Quantidade: 2</p>
                  </div>
                  <p className="font-semibold text-amber-900">R$ 24,00</p>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-amber-200">
                  <div>
                    <p className="font-semibold text-amber-900">Cuca de Banana</p>
                    <p className="text-sm text-amber-700">Quantidade: 1</p>
                  </div>
                  <p className="font-semibold text-amber-900">R$ 32,00</p>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-amber-200">
                  <div>
                    <p className="font-semibold text-amber-900">Pastel de Queijo</p>
                    <p className="text-sm text-amber-700">Quantidade: 5</p>
                  </div>
                  <p className="font-semibold text-amber-900">R$ 40,00</p>
                </div>
                <div className="flex justify-between items-center pt-3">
                  <p className="text-amber-700">Taxa de Serviço</p>
                  <p className="font-semibold text-amber-900">R$ 4,70</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card className="border-green-200 bg-green-50 mb-6">
            <CardHeader>
              <CardTitle className="text-green-900">Precisa de Ajuda?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-green-900">
                Você pode acompanhar seu pedido ou tirar dúvidas entrando em contato conosco:
              </p>
              <div className="space-y-2">
                <p className="text-green-900">
                  <span className="font-semibold">WhatsApp:</span>{" "}
                  <a
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:underline"
                  >
                    (11) 9999-9999
                  </a>
                </p>
                <p className="text-green-900">
                  <span className="font-semibold">Email:</span> contato@padaria.com.br
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Link href="/produtos">
              <a className="flex-1">
                <Button variant="outline" className="w-full border-amber-200">
                  Continuar Comprando
                </Button>
              </a>
            </Link>
            <Link href="/">
              <a className="flex-1">
                <Button className="w-full bg-amber-600 hover:bg-amber-700">
                  Voltar para Home
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
