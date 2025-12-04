import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { ShoppingCart, Croissant, Coffee, Heart, Truck, Clock } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50 to-white">
      {/* Navigation Header */}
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
            <Link href="/carrinho">
              <a className="text-amber-900 hover:text-amber-700 font-medium flex items-center gap-1">
                <ShoppingCart className="w-5 h-5" />
                Carrinho
              </a>
            </Link>
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-amber-700">Olá, {user?.name}</span>
                <Link href="/conta">
                  <a className="text-amber-900 hover:text-amber-700 font-medium">Minha Conta</a>
                </Link>
              </div>
            ) : (
              <a href={getLoginUrl()} className="text-amber-900 hover:text-amber-700 font-medium">
                Entrar
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
              Pão Fresco Direto para Sua Mesa
            </h1>
            <p className="text-lg text-amber-800 mb-6">
              Descubra o sabor autêntico de pães artesanais, cucas caseiras, doces irresistíveis e salgados deliciosos. 
              Feito com ingredientes selecionados e muito amor.
            </p>
            <div className="flex gap-4">
              <Link href="/produtos">
                <a className="inline-block">
                  <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
                    Ver Produtos
                  </Button>
                </a>
              </Link>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-50">
                  Fale Conosco
                </Button>
              </a>
            </div>
          </div>
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <Croissant className="w-32 h-32 text-amber-600 mx-auto mb-4 opacity-50" />
              <p className="text-amber-700 font-medium">Imagem de Destaque</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-white py-16 border-t border-amber-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-amber-900 mb-12 text-center">Nossas Categorias</h2>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { icon: Croissant, name: "Pães", color: "bg-amber-100" },
              { icon: Coffee, name: "Cafés", color: "bg-orange-100" },
              { icon: Heart, name: "Doces", color: "bg-rose-100" },
              { icon: ShoppingCart, name: "Salgados", color: "bg-green-100" },
              { icon: Croissant, name: "Cucas", color: "bg-yellow-100" },
            ].map((cat) => (
              <Link key={cat.name} href={`/produtos?categoria=${cat.name.toLowerCase()}`}>
                <a className="group">
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className={`${cat.color} w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                        <cat.icon className="w-8 h-8 text-amber-700" />
                      </div>
                      <h3 className="font-semibold text-amber-900">{cat.name}</h3>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-amber-900 mb-12 text-center">Por Que Escolher a Gente?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-amber-100">
            <CardHeader>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <Croissant className="w-6 h-6 text-amber-600" />
              </div>
              <CardTitle className="text-amber-900">Receitas Artesanais</CardTitle>
            </CardHeader>
            <CardContent className="text-amber-800">
              Feito com ingredientes selecionados e muito cuidado. Cada produto é preparado com paixão.
            </CardContent>
          </Card>

          <Card className="border-amber-100">
            <CardHeader>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-amber-600" />
              </div>
              <CardTitle className="text-amber-900">Entrega Rápida</CardTitle>
            </CardHeader>
            <CardContent className="text-amber-800">
              Receba seus pedidos fresquinhos na sua porta. Entrega no mesmo dia para a região.
            </CardContent>
          </Card>

          <Card className="border-amber-100">
            <CardHeader>
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <CardTitle className="text-amber-900">Sempre Fresco</CardTitle>
            </CardHeader>
            <CardContent className="text-amber-800">
              Preparamos os produtos conforme os pedidos chegam. Garantia de frescor em cada compra.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-orange-600 py-16 mt-8">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Pronto para Saborear?</h2>
          <p className="text-lg mb-8 opacity-90">Explore nosso cardápio completo e faça seu pedido agora mesmo!</p>
          <Link href="/produtos">
            <a className="inline-block">
              <Button size="lg" className="bg-white text-amber-600 hover:bg-amber-50 font-semibold">
                Começar Compras
              </Button>
            </a>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Croissant className="w-5 h-5" />
                Padaria Online
              </h3>
              <p className="text-amber-100">Pão fresco, feito com amor. Desde 2024.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-amber-100">
                <li><Link href="/produtos"><a className="hover:text-white">Produtos</a></Link></li>
                <li><Link href="/sobre"><a className="hover:text-white">Sobre Nós</a></Link></li>
                <li><Link href="/contato"><a className="hover:text-white">Contato</a></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <p className="text-amber-100 mb-2">📞 (11) 9999-9999</p>
              <p className="text-amber-100 mb-4">📧 contato@padaria.com.br</p>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
          <div className="border-t border-amber-800 pt-8 text-center text-amber-100">
            <p>&copy; 2024 Padaria Online. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
