---
title: Óticas Popular
slug: oticas-popular
order: 0
featured: true
category: sites
meta: Cliente · Parnaíba, PI · 2026
year: 2026
client: Óticas Popular
role: Design e desenvolvimento
status: No ar
stack:
  - Next.js
  - Tailwind
  - Node.js
  - Asaas
summary: O site de uma rede de óticas com duas lojas em Parnaíba, refeito do zero. Saiu de um folheto que mandava o cliente perguntar no WhatsApp para uma loja online com catálogo, preço, carrinho e retirada na loja.
url: https://oticaspopular.com
cover: ../../../assets/projects/oticas-popular.jpg
video: ''
---

## O problema

A Óticas Popular tem duas lojas em Parnaíba, uma no Centro e outra na Av. Dr. João Silva Filho. O site antigo funcionava como um folheto: um pop-up de promoção cobria a página assim que o cliente chegava, o menu tinha quatro links e nenhuma busca, e a primeira tela não mostrava nenhum produto.

Não havia catálogo nem preço. A seção de produtos tinha três fotos ilustrativas e um botão "Entrar em contato", então toda dúvida virava mensagem no WhatsApp da loja e o site não vendia nada.

![Página inicial antiga, com um pop-up de promoção cobrindo a tela e o menu com quatro links](../../../assets/projects/oticas-popular/inicio-antes.jpg)

![Seção de produtos do site antigo, com três fotos ilustrativas e o botão Entrar em contato](../../../assets/projects/oticas-popular/produtos-antes.jpg)

## Decisões

- **Refazer do zero, mantendo a marca.** A logo, as cores oficiais (magenta #94288B, ouro #FCC300, amarelo #FCDB00 e branco) e o slogan "Sua visão, nossa missão." ficaram. A linguagem segue a das outras marcas do grupo, sem copiar nenhuma delas.
- **De site institucional a loja online.** No caminho, o pedido mudou: o site passou a ter carrinho, checkout e pagamento online pela API da Asaas, com retirada na loja ou entrega por motoboy.
- **Preço na vitrine.** Cada modelo tem foto, cores, preço e parcelas sem juros, em vez de "entre em contato".
- **A promoção vira banner.** O pop-up saiu. Roleta, Indique e Ganhe e as campanhas aparecem no carrossel do topo, sem bloquear a navegação.
- **As duas lojas no centro da compra.** Estoque por loja, página de cada unidade e um WhatsApp que pergunta com qual loja o cliente quer falar.
- **Pensado para o celular**, porque a maior parte dos clientes chega pelo Instagram e pelo WhatsApp.
- **Next.js com Tailwind e backend em Node no mesmo projeto**, cuidando de contas, pedidos, roleta, indicações e pagamentos.

## O sistema

A primeira tela mostra busca, favoritos, sacola, conta e WhatsApp no topo. O horário, as duas lojas e o Indique e Ganhe ficam sempre visíveis.

![Nova página inicial, com busca, sacola e conta no topo e o banner do Indique e Ganhe](../../../assets/projects/oticas-popular/inicio-depois.jpg)

O catálogo de armações tem filtros por formato, material, cor, marca, preço e loja, além de busca por modelo, marca ou SKU.

![Catálogo de armações com os filtros na lateral e os modelos com foto e preço](../../../assets/projects/oticas-popular/catalogo.jpg)

A página de produto responde antes da pergunta: preço, desconto e parcelas, medidas da armação (aro, ponte, altura e haste), quantas peças tem em cada loja, compra com retirada ou entrega, cores, avaliações e favoritos.

![Página de produto com preço, parcelas, medidas da armação e estoque em cada loja](../../../assets/projects/oticas-popular/produto.jpg)

No celular, quem chega do Instagram ou do WhatsApp cai direto numa vitrine com busca e categorias, e não num aviso que precisa fechar.

![No celular, lado a lado: o site antigo com o pop-up, o novo início e a página de produto](../../../assets/projects/oticas-popular/celular.jpg)

O site antigo terminava em quatro blocos. O novo leva o cliente da vitrine ao balcão: novidades, lentes, roleta, Indique e Ganhe, as duas lojas no mapa, dúvidas e newsletter.

![A página inicial inteira, antes e depois, na mesma escala](../../../assets/projects/oticas-popular/pagina-inteira.jpg)

## O que mudou

- **Produtos:** de três fotos ilustrativas para um catálogo com filtros por formato, material, cor, marca, preço e loja.
- **Preço:** de "só perguntando no WhatsApp" para preço na vitrine e na página, com parcelas.
- **Venda:** de nenhuma venda pelo site para carrinho e checkout, com retirada na loja ou motoboy.
- **Estoque:** de invisível para a quantidade em cada loja e aviso quando o modelo chegar.
- **Cliente:** de um login simples para minha conta, pedidos e favoritos.
- **Promoções:** de pop-up e banners para Roleta da Sorte (até 80% na armação, uma vez por CPF), Indique e Ganhe (R$ 50 por Pix) e cupom de influenciador com controle de comissão.
- **Equipe:** de nada para um painel de pedidos, estoque, cupons e parceiros.

## Resultado

O site está no ar em oticaspopular.com.
