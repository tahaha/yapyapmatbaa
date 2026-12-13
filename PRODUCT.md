# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primarily small local business owners (cafés, hairdressers, shop owners) browsing on their phones. They want printed materials for their business, check what is available and roughly what it costs, then message the print shop on WhatsApp to order.

## Product Purpose

YapyapMatbaa is a print shop's static catalog site. It shows print products (business cards, brochures, magnets, sticker labels, flyers, posters) with variants and prices, and routes every order or question to WhatsApp. Success means a visitor finds the right product and sends a WhatsApp message with enough detail to get a quote.

## Positioning

Free design support (the shop prepares the design if the customer has none), affordable prices shown openly, and speed (fast reply, fast quote, fast delivery).

## Operating Context

- Ordering happens entirely in WhatsApp; the site has no cart, checkout or payment.
- Content (products, prices, campaigns, reviews, FAQ, contact number) is managed by the shop owner in an admin panel and published as `public/site-data.json`.
- Hosted on GitHub Pages; product pages are pre-rendered at build time for SEO.

## Capabilities and Constraints

- Stack: React 19, Vite 8, Tailwind 4, pnpm. No backend.
- Pages: home, product list, product detail with variant selection, KVKK page, admin panel (`/admin/`).
- Home sections: hero, featured products, campaigns, reviews, Instagram, FAQ.
- Cookie consent banner and GA4 are present (KVKK compliance tracked in WP-20).
- Language: Turkish.

## Brand Commitments

- Name: YapyapMatbaa.
- Voice: direct, friendly, Turkish; "Hızlı yanıt · Ücretsiz teklif".
- Assets: `public/favicon.svg`, `public/og.png`, product images in `public/images/`, self-hosted fonts in `public/fonts/`.

## Evidence on Hand

- Real product catalog and prices come from `site-data.json` (admin-managed).
- Customer reviews and Instagram content are admin-managed; do not invent reviews, prices or delivery times.

## Product Principles

1. Phone first: the primary visitor is on a mobile screen.
2. Every path ends in a clear WhatsApp message.
3. Show prices and options plainly; no hidden steps.
4. The shop owner must be able to change content without code.
