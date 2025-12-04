import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, Minus, Croissant, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";

interface CartItem {
  id: number;
  productId: number;
  productName: string;
  price: number;
  quantity: number;
}

export default function Carrinho() {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      productId: 1,
      productName: "Pão Francês",
      price: 1200,
      quantity: 2,
    },
    {
      id: 2,
      productId: 3,
      productName: "Cuca de Banana",
      price: 3200,
      quantity: 1,
    },
  ]);

  const handleRemoveItem = (itemId: number) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
    toast.success("Produto removido do carrinho");
  };

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems(
      cartItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxa = Math.round(subtotal * 0.05); // 5% de taxa
  const total = subtotal + taxa;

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
          <ShoppingCart className="w-16 h-16 text-amber-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-amber-900 mb-4">Faça Login para Continuar</h1>
          <p className="text-amber-800 mb-6">Você precisa estar autenticado para acessar o carrinho.</p>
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
          <Link href="/produtos">
            <a className="text-amber-900 hover:text-amber-700 font-medium">Continuar Comprando</a>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-amber-900 mb-8">Seu Carrinho</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="w-16 h-16 text-amber-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-amber-900 mb-4">Carrinho Vazio</h2>
            <p className="text-amber-800 mb-6">Adicione produtos para começar suas compras!</p>
            <Link href="/produtos">
              <a className="inline-block">
                <Button className="bg-amber-600 hover:bg-amber-700">Ver Produtos</Button>
              </a>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id} className="border-amber-100">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-24 h-24 rounded flex items-center justify-center flex-shrink-0">
                        <Croissant className="w-12 h-12 text-amber-400 opacity-50" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-amber-900 text-lg mb-2">
                          {item.productName}
                        </h3>
                        <p className="text-amber-600 font-semibold mb-4">
                          R$ {(item.price / 100).toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            className="border-amber-200"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <Input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              handleUpdateQuantity(item.id, parseInt(e.target.value) || 1)
                            }
                            className="w-16 text-center border-amber-200"
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            className="border-amber-200"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-amber-900 mb-4">
                          R$ {((item.price * item.quantity) / 100).toFixed(2)}
                        </p>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <Card className="border-amber-100 sticky top-24">
                <CardHeader>
                  <CardTitle className="text-amber-900">Resumo do Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-amber-800">
                    <span>Subtotal:</span>
                    <span>R$ {(subtotal / 100).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-amber-800">
                    <span>Taxa de Serviço:</span>
                    <span>R$ {(taxa / 100).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-amber-200 pt-4 flex justify-between font-bold text-lg text-amber-900">
                    <span>Total:</span>
                    <span>R$ {(total / 100).toFixed(2)}</span>
                  </div>

                  <div className="space-y-3 pt-4">
                    <Link href="/checkout">
                      <a className="block">
                        <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold">
                          Ir para Checkout
                        </Button>
                      </a>
                    </Link>
                    <Link href="/produtos">
                      <a className="block">
                        <Button variant="outline" className="w-full border-amber-200">
                          Continuar Comprando
                        </Button>
                      </a>
                    </Link>
                  </div>

                  <div className="bg-amber-50 p-4 rounded text-sm text-amber-800">
                    <p className="font-semibold mb-2">📦 Entrega Rápida</p>
                    <p>Receba seu pedido no mesmo dia na região!</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
