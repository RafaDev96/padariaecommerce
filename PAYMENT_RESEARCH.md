# Pesquisa de Integração de Pagamentos - Stripe

## Resumo Executivo

O Stripe oferece suporte completo para pagamentos no Brasil através de três métodos principais: **Pix**, **Cartões de Crédito** e **Cartões de Débito**. A integração é simplificada através de produtos pré-construídos como Checkout ou Elements.

## Métodos de Pagamento Suportados

### 1. Pix (Sistema de Pagamento em Tempo Real)

**Características principais:**
- Sistema de pagamento em tempo real desenvolvido pelo Banco Central do Brasil
- Funciona através de transferência de fundos entre contas bancárias
- Cliente aprova escaneando código QR ou copiando string Pix no app bancário
- Moeda: BRL (Real Brasileiro)
- Confirmação: Iniciada pelo cliente
- Sem suporte a pagamentos recorrentes

**Fluxo de pagamento:**
1. Cliente seleciona Pix no checkout
2. Recebe string Pix e/ou código QR
3. Faz pagamento através do app bancário ou internet banking
4. Recebe notificação de conclusão

**Limitações de transação:**
- Mínimo: 0.50 BRL
- Máximo: 3.000 USD por transação
- Limite mensal: 10.000 USD por cliente por negócio

**Imposto IOF (Imposto sobre Operações Financeiras):**
- Aplicável em transações com câmbio (BRL para USD)
- Taxa atual: 3,5% do valor da transação
- Opções: Cliente paga (padrão) ou negócio absorve
- Stripe e parceiro (EBANX) coletam e remessam automaticamente

**Reembolsos:**
- Permitidos até 90 dias após pagamento original
- Refletido na conta em poucos minutos

### 2. Cartões de Crédito e Débito

**Características principais:**
- Vinculados a conta de débito ou crédito em banco
- Cliente insere informações do cartão no checkout
- Suportados por padrão em todas as integrações online
- Marcas suportadas: Visa, Mastercard, American Express, Discover, Diners Club, China UnionPay, JCB

**Fluxo de pagamento:**
1. Cliente seleciona cartão como método de pagamento
2. Insere informações do cartão
3. Pode haver etapas de verificação de segurança adicional (3D Secure/SCA)
4. Pagamento é processado

**Considerações de segurança:**
- SCA (Strong Customer Authentication) obrigatório em regiões reguladas (Europa, Índia)
- 3D Secure suportado por padrão em Checkout, Payment Links e Hosted Invoice
- Verificação adicional pode ser necessária dependendo do banco e localização

## Opções de Integração

### Recomendado: Stripe Checkout (Pré-construído)

**Vantagens:**
- Stripe determina automaticamente os métodos de pagamento mais relevantes
- Não precisa integrar cada método individualmente
- Interface hospedada e segura
- Suporta todos os métodos (Pix, cartões, etc.)
- Manipulação automática de IOF e divulgações ao cliente

**Como ativar:**
1. Acessar Stripe Dashboard
2. Ativar Pix nas Payment methods settings
3. Seguir quickstart para Checkout

### Alternativa: Elements (Componentes UI customizáveis)

- Componentes UI drop-in customizáveis
- Maior controle sobre experiência do usuário
- Requer mais implementação manual

### Alternativa: Payment Links

- Links de pagamento pré-construídos
- Útil para compartilhar via WhatsApp ou email
- Menos flexível que Checkout

## Fluxo Recomendado para E-commerce de Padaria

1. **Usar Stripe Checkout** como base (mais seguro e simples)
2. **Ativar Pix** como método principal (preferência brasileira)
3. **Manter cartões** como alternativa
4. **Configurar IOF** com opção `never` (cliente paga) para melhor conversão
5. **Implementar notificações** de conclusão de pedido

## Próximos Passos

1. Obter chave de API do Stripe
2. Configurar webhook para notificações de pagamento
3. Implementar tRPC procedure para criar Payment Intent
4. Integrar Stripe Checkout no frontend
5. Testar fluxo completo com modo teste

## Referências

- Documentação Pix: https://docs.stripe.com/payments/pix
- Documentação Cartões: https://docs.stripe.com/payments/cards
- Métodos de Pagamento Aceitos no Brasil: https://support.stripe.com/questions/accepted-payment-methods-in-brazil
