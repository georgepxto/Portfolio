---
title: Óticas Popular
slug: oticas-popular
order: 0
featured: true
category: sites
label: Project
meta: Client · Parnaíba, PI · 2026
year: 2026
client: Óticas Popular
role: Design and development
status: Live
stack:
  - Next.js
  - Tailwind
  - Node.js
  - Asaas
summary: The website of an optical store chain with two stores in Parnaíba, rebuilt from scratch. It went from a brochure that sent customers to ask on WhatsApp to an online store with a catalog, prices, a cart and in-store pickup.
url: https://oticaspopular.com
cover: ../../../assets/projects/oticas-popular.jpg
video: ''
---

## The problem

Óticas Popular has two stores in Parnaíba, one downtown and one on Av. Dr. João Silva Filho. The old website worked like a brochure: a promotion pop-up covered the page as soon as a customer arrived, the menu had four links and no search, and the first screen showed no products.

There was no catalog and no prices. The products section had three stock photos and a "Contact us" button, so every question turned into a WhatsApp message to the store, and the website sold nothing.

![Old home page, with a promotion pop-up covering the screen and a four-link menu](../../../assets/projects/oticas-popular/inicio-antes.jpg)

![Products section of the old website, with three stock photos and a Contact us button](../../../assets/projects/oticas-popular/produtos-antes.jpg)

## Decisions

- **Rebuilt from scratch, keeping the brand.** The logo, the official colors (magenta #94288B, gold #FCC300, yellow #FCDB00 and white) and the slogan "Sua visão, nossa missão." stayed. The visual language follows the group's other brands without copying any of them.
- **From institutional site to online store.** Along the way the brief changed: the site now has a cart, checkout and online payment through the Asaas API, with in-store pickup or motorcycle delivery.
- **Prices in the storefront.** Each model has photos, colors, price and interest-free installments, instead of "contact us".
- **The promotion becomes a banner.** The pop-up is gone. The prize wheel, the referral program and campaigns live in the top carousel without blocking navigation.
- **Both stores at the center of the purchase.** Stock per store, a page for each location and a WhatsApp button that asks which store the customer wants to talk to.
- **Built for mobile**, since most customers arrive from Instagram and WhatsApp.
- **Next.js with Tailwind and a Node backend in the same project**, handling accounts, orders, the prize wheel, referrals and payments.

## The system

The first screen shows search, favorites, bag, account and WhatsApp at the top. Opening hours, both stores and the referral program are always visible.

![New home page, with search, bag and account at the top and the referral program banner](../../../assets/projects/oticas-popular/inicio-depois.jpg)

The frames catalog has filters by shape, material, color, brand, price and store, plus search by model, brand or SKU.

![Frames catalog with filters on the side and the models with photo and price](../../../assets/projects/oticas-popular/catalogo.jpg)

The product page answers before the question: price, discount and installments, frame measurements (lens, bridge, height and temple), how many pieces each store has, pickup or delivery, colors, reviews and favorites.

![Product page with price, installments, frame measurements and stock in each store](../../../assets/projects/oticas-popular/produto.jpg)

On mobile, people coming from Instagram or WhatsApp land straight on a storefront with search and categories, not on a notice they have to close.

![On mobile, side by side: the old site with the pop-up, the new home and the product page](../../../assets/projects/oticas-popular/celular.jpg)

The old website ended after four blocks. The new one takes the customer from the storefront to the counter: new arrivals, lenses, the prize wheel, the referral program, both stores on the map, FAQ and a newsletter.

![The whole home page, before and after, at the same scale](../../../assets/projects/oticas-popular/pagina-inteira.jpg)

## What changed

- **Products:** from three stock photos to a catalog with filters by shape, material, color, brand, price and store.
- **Prices:** from "ask on WhatsApp" to prices in the storefront and on the product page, with installments.
- **Sales:** from no sales on the website to a cart and checkout, with in-store pickup or motorcycle delivery.
- **Stock:** from invisible to the quantity in each store and an alert when a model arrives.
- **Customers:** from a basic login to an account with orders and favorites.
- **Promotions:** from a pop-up and banners to a prize wheel (up to 80% off frames, once per CPF), a referral program (R$ 50 via Pix) and influencer coupons with commission tracking.
- **Team:** from nothing to a dashboard for orders, stock, coupons and partners.

## Result

The website is live at oticaspopular.com.
