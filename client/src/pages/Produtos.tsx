import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Search, Croissant } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";

const CATEGORIES = [
  { id: 1, name: "Pães", slug: "paes" },
  { id: 2, name: "Cucas", slug: "cucas" },
  { id: 3, name: "Doces", slug: "doces" },
  { id: 4, name: "Salgados", slug: "salgados" },
  { id: 5, name: "Cafés", slug: "cafes" },
];

export default function Produtos() {
  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data - será substituído por chamada tRPC real
  const mockProducts = [
    {
      id: 1,
      name: "Pão Francês",
      slug: "pao-frances",
      price: 1200, // R$ 12.00
      categoryId: 1,
      description: "Pão francês crocante, feito diariamente",
      imageUrl: "/placeholder-product.jpg",
      available: 1,
    },
    {
      id: 2,
      name: "Bolo de Chocolate",
      slug: "bolo-chocolate",
      price: 4500, // R$ 45.00
      categoryId: 3,
      description: "Bolo de chocolate caseiro com cobertura de ganache",
      imageUrl: "/placeholder-product.jpg",
      available: 1,
    },
    {
      id: 3,
      name: "Cuca de Banana",
      slug: "cuca-banana",
      price: 3200, // R$ 32.00
      categoryId: 2,
      description: "Cuca tradicional com banana e canela",
      imageUrl: "/placeholder-product.jpg",
      available: 1,
    },
    {
      id: 4,
      name: "Café Premium",
      slug: "cafe-premium",
      price: 2800, // R$ 28.00
      categoryId: 5,
      description: "Café especial moído na hora",
      imageUrl: "/placeholder-product.jpg",
      available: 1,
    },
    {
      id: 5,
      name: "Pastel de Queijo",
      slug: "pastel-queijo",
      price: 800, // R$ 8.00
      categoryId: 4,
      description: "Pastel crocante recheado com queijo derretido",
      imageUrl: "/placeholder-product.jpg",
      available: 1,
    },
    {
      id: 6,
      name: "Pão de Queijo",
      slug: "pao-queijo",
      price: 1500, // R$ 15.00
      categoryId: 1,
      description: "Pão de queijo meia assado, pronto para aquecer",
      imageUrl: "/placeholder-product.jpg",
      available: 1,
    },
  ];

  const filteredProducts = mockProducts.filter((product) => {
    const matchesCategory = !selectedCategory || product.categoryId === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (productId: number) => {
    if (!isAuthenticated) {
      toast.error("Faça login para adicionar produtos ao carrinho");
      return;
    }
    toast.success("Produto adicionado ao carrinho!");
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
          <div className="flex items-center gap-4">
            <Link href="/carrinho">
              <a className="text-amber-900 hover:text-amber-700 font-medium flex items-center gap-1">
                <ShoppingCart className="w-5 h-5" />
              </a>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-3 w-5 h-5 text-amber-400" />
            <Input
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-amber-200 focus:border-amber-500"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              className={selectedCategory === null ? "bg-amber-600 hover:bg-amber-700" : "border-amber-200"}
            >
              Todos
            </Button>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                className={selectedCategory === cat.id ? "bg-amber-600 hover:bg-amber-700" : "border-amber-200"}
              >
                {cat.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="flex flex-col hover:shadow-lg transition-shadow border-amber-100">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 h-48 flex items-center justify-center rounded-t-lg">
                  <Croissant className="w-16 h-16 text-amber-400 opacity-50" />
                </div>
                <CardHeader className="flex-1">
                  <CardTitle className="text-lg text-amber-900">{product.name}</CardTitle>
                  <CardDescription className="text-amber-700">{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-amber-600">
                      R$ {(product.price / 100).toFixed(2)}
                    </span>
                  </div>
                  <Button
                    onClick={() => handleAddToCart(product.id)}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Adicionar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-amber-800 text-lg">Nenhum produto encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
}
