# Padaria Online - TODO

## Funcionalidades Principais

### Página de Apresentação
- [x] Header com logo e navegação
- [x] Hero section com apresentação da padaria
- [x] Seção de destaques/produtos em destaque
- [x] Seção Sobre Nós (Features)
- [x] Footer com informações de contato

### Catálogo de Produtos
- [x] Schema de banco de dados para produtos
- [x] Página de listagem de produtos
- [x] Filtros por categoria (pães, cucas, doces, salgados, cafés)
- [x] Busca de produtos
- [ ] Página de detalhe do produto (em progresso)
- [ ] Imagens dos produtos (placeholder implementado)

### Carrinho de Compras
- [x] Adicionar produtos ao carrinho
- [x] Visualizar carrinho
- [x] Editar quantidade de itens
- [x] Remover itens do carrinho
- [x] Cálculo de total

### Sistema de Pagamento
- [ ] Integração com Stripe (Pix, cartão de crédito/débito) - aguardando chaves de API
- [x] Página de checkout com formulário
- [x] Página de confirmação de pedido
- [x] Schema de banco de dados para pedidos
- [x] tRPC procedures para criar e recuperar pedidos

### Contato via WhatsApp
- [x] Página de contato completa
- [x] Botão de contato via WhatsApp
- [x] Link para conversa no WhatsApp
- [x] Múltiplos canais de contato (WhatsApp, telefone, email)
- [x] Formulário de contato

### Funcionalidades Adicionais
- [x] Sistema de autenticação de usuários (Manus OAuth)
- [ ] Histórico de pedidos do usuário (estrutura pronta)
- [ ] Notificações de pedido (estrutura pronta)
- [x] Responsivo mobile-first
- [x] Design com tema de padaria (cores âmbar/laranja)

## Próximos Passos
1. Obter chaves de API do Stripe (sk_test_ e pk_test_)
2. Integrar Stripe.js no frontend
3. Implementar webhook do Stripe para notificações de pagamento
4. Adicionar imagens reais dos produtos
5. Implementar página de detalhe do produto
6. Testar fluxo completo de compra
7. Deploy e publicação

## Notas de Implementação
- Stack: React 19 + Tailwind 4 + Express 4 + tRPC 11 + MySQL
- Design responsivo mobile-first
- Carrinho de compras similar ao iFood
- Integração com WhatsApp via link direto (sem API necessária)
- Pronto para integração com Stripe quando chaves forem fornecidas
