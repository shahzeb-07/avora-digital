---
title: "WooCommerce to Shopify migration checklist: data, redirects and what doesn't move"
description: "A step-by-step WooCommerce to Shopify migration checklist: what Shopify's free tool imports, what it can't (orders, coupons, passwords, reviews), how to map URLs and keep your Google rankings."
date: 2026-12-08
category: Shopify
tags: WooCommerce, Shopify migration, SEO redirects, Replatforming
image: assets/blog/woocommerce-to-shopify-migration.jpg
imageAlt: WooCommerce to Shopify migration checklist covering export, import, redirects and launch
author: Shahzeb Jan Gondal
---

Most WooCommerce to Shopify migration guides on page one are written by companies that sell migration apps. They're useful, and they end the same way: install the app. What they skip is the part that decides whether the move goes well, which is everything around the import: which data your chosen tool can't carry, how your URLs change, and what to check before you point the domain.

This checklist covers the whole move in the order we'd do it. Shopify's migration steps, limits and URL rules below come from Shopify's Help Center and changelog, the WooCommerce docs and Google Search Central, all checked on 8 December 2026.

## What moves, and how

Shopify has a free Store Migration app, made by Shopify, that imports WooCommerce products and customers from CSV files. Everything else needs a CSV, a third-party app or manual work. Here's the full picture from [Shopify's WooCommerce migration guide](https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-woocommerce):

| Data | Shopify's free tools | What Shopify's guide says |
|---|---|---|
| Products and variants | Yes, from the WooCommerce product CSV | Imported as drafts. Categories become tags, which you then turn into collections |
| Product images | Yes | Downloaded from your old image URLs during import, so keep the WooCommerce site online until it finishes |
| Customers | Yes, but you need a customer CSV first | WooCommerce has no full customer export. The Analytics customer report leaves out street addresses |
| Historical orders | No | Needs a third-party app such as LitExtension, Matrixify or Ablestar |
| Coupons | No | Recreate them as Shopify discounts, or use Matrixify |
| Blog posts and pages | No | Not in WooCommerce exports. Recreate them or use an app |
| Product reviews | No | Not in the product export. Use a reviews app's importer, such as Judge.me or Ablestar |
| Customer passwords | Never | Can't be migrated by any tool |

Shopify's general migration page also says the import order matters: products first, then customers, then historical orders. ([Shopify Help: migrate to Shopify](https://help.shopify.com/en/manual/migrating-to-shopify))

## Step 1: take stock before you export

Do this on the live WooCommerce store, before anything else.

- Count products, variable products and the largest number of attributes on any product.
- List every plugin and what it does: reviews, subscriptions, wishlists, bundles, product add-ons, B2B pricing, loyalty points. Each one needs a Shopify equivalent or a decision to drop it.
- Export your top landing pages from Google Search Console (Performance > Pages, last 12 months). These are the URLs you can't afford to lose.
- Note anything custom in your checkout, such as delivery date pickers or extra fields.

The attribute count matters because of one hard limit. Shopify's guide says products can have a maximum of 3 options, and WooCommerce products with 4 or more variation attributes import without their variants. If you sell something like a shirt with size, colour, fit and sleeve length, you'll need to restructure it: combine two attributes into one option ("Slim / Long sleeve"), split it into separate products, or handle one choice as a product add-on.

## Step 2: export from WooCommerce

**Products.** In WordPress admin, go to Products > All Products > Export, then Generate CSV. WooCommerce's docs say you can choose which product types and categories to export, and that ticking "Yes, export all custom meta" adds meta columns with a `meta:` prefix. Export the meta even if you don't think you need it, because SEO plugins and spec fields often live there. ([WooCommerce docs: product CSV importer and exporter](https://woocommerce.com/document/product-csv-importer-exporter/))

**Customers.** Shopify's guide points to a paid WooCommerce export plugin for a full customer file, because the built-in Analytics export has no street addresses. For many stores, emails and names are enough. Addresses matter mainly for B2B or repeat-delivery customers.

**Everything else.** Write down coupon codes, their rules and expiry dates. Copy your policy pages and any blog posts you want to keep. If you plan to move orders, wait: the order apps connect to WooCommerce directly, so you don't export orders by hand.

## Step 3: clean the product file before import

This is where most of the work is. Shopify's guide maps the WooCommerce columns like this:

| WooCommerce column | Shopify column | Watch out for |
|---|---|---|
| Name | Title | Only on the first row of each product |
| Attribute 1 and 2 name/value | Option1 and Option2 name/value | Maximum 3 options |
| Weight | Weight value (grams) | Convert: kg × 1,000, lb × 453.6, oz × 28.35 |
| Stock | Inventory quantity | Only for single-location stores |
| Regular price | Price | Sale dates don't import |
| Categories | Tags | Build collections from tags after import |
| Images | Product image URL | One URL per row |

Two checks before you upload:

1. **Handles.** Shopify builds each product URL from its handle, so keep the WooCommerce slug as the handle wherever you can. `/product/linen-shirt` becoming `/products/linen-shirt` is one predictable redirect rule. A changed slug is a redirect you have to map by hand.
2. **Sale prices.** Shopify uses Price and Compare-at price. Decide product by product whether a WooCommerce sale price is a real current price or an old promotion, because sale end dates won't come across.

Then go to Products > Import in Shopify, untick "Publish new products to all sales channels", preview and import. That keeps the products off your storefront until you've checked them. (If you use the Store Migration app instead, Shopify says products arrive as drafts.)

## Step 4: customers and the password question

Customers import through Customers > Import. Shopify's guide warns that the customer CSV must match Shopify's headings exactly, because customer imports have no column mapping. Use Shopify's sample customer CSV as the template.

Passwords can't move. Most guides stop there and suggest an email asking customers to reset their password. For a store opening on Shopify now, there's a simpler answer. Shopify's changelog of 26 February 2026 says legacy customer accounts are deprecated and no longer offered to new stores. The current customer accounts sign people in with their email and a one-time code, with no password at all. ([Shopify changelog](https://changelog.shopify.com/posts/legacy-customer-accounts-are-now-deprecated))

So your returning customers just enter the same email address and get a code. Tell them that in your launch email and on the login page, and you avoid a wave of "I can't log in" messages.

Marketing consent is a separate issue. Only mark customers as subscribed to email marketing in Shopify if they agreed to it on the old store, and keep a record of where that consent came from.

## Step 5: orders, reviews, coupons and subscriptions

**Orders.** You need order history for customer service and for repeat-customer reporting. You don't need it for anything to work on Shopify. If you want it, pick an app. As a price reference, Matrixify's App Store listing shows a Basic plan at $20 a month with up to 1,000 orders and 2,000 customers per file, and a Big plan at $50 a month with 10,000 orders and 20,000 customers per file. ([Matrixify on the Shopify App Store](https://apps.shopify.com/excel-export-import)) A one-month plan is often enough for a one-off migration.

**Reviews.** Import them with your Shopify reviews app's importer. Check that each review lands on the right product, especially if you changed handles.

**Coupons.** Recreate active codes as Shopify discounts. Don't bring back expired ones.

**Subscriptions.** If you use WooCommerce Subscriptions, treat this as its own project. Choose the Shopify subscription app first and ask its support team how they migrate existing subscribers and saved payment details before you set a launch date.

## Step 6: map every URL and set up redirects

Shopify uses different URL patterns from WooCommerce. On a default WooCommerce install the product base is `/product/` and the category base is `/product-category/` ([WooCommerce docs: permalinks](https://woocommerce.com/document/permalinks/)). On Shopify they become:

| Page type | WooCommerce default | Shopify |
|---|---|---|
| Product | /product/linen-shirt/ | /products/linen-shirt |
| Category | /product-category/shirts/ | /collections/shirts |
| Tag | /product-tag/summer/ | Usually a collection, e.g. /collections/summer |
| Page | /about-us/ | /pages/about-us |
| Blog post | Depends on your permalink setting, e.g. /post-name/ | /blogs/news/post-name |
| Shop page | /shop/ | /collections/all |

Shopify's redirect rules you need to know ([Shopify Help: URL redirects](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect)):

- Add redirects under Content > Menus > URL redirects, one at a time or by CSV import with "Redirect from" and "Redirect to" columns.
- Standard plans allow up to 100,000 redirects.
- A redirect only fires if the old URL is broken on Shopify. If the old path still loads a real page, the redirect won't work.

Google's site move guide says to map old URLs to new ones from your sitemaps, analytics and CMS, use permanent server-side redirects, and keep them "for as long as possible, generally at least 1 year". It also says to expect "temporary fluctuation in site ranking during the move". ([Google Search Central: site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes))

Build the map in a spreadsheet: old URL in column A, new URL in column B. Start from your WooCommerce sitemap plus the Search Console pages export from Step 1, so you catch old URLs that still get traffic even if they're no longer in the sitemap. Every old URL should point to its closest match. Sending everything to the home page throws away what each page had built up.

## Step 7: rebuild what customers see

- Pick and set up the theme. Shopify's guide suggests trying paid themes before buying.
- Set shipping zones and rates, taxes and payments. If you sell to the UK, EU, Canada or Australia, our [VAT, GST and sales tax setup guide](/blog/shopify-vat-gst-sales-tax-setup) covers the tax side.
- Rewrite meta titles and descriptions for products, collections and pages. Shopify's guide lists this as a step, and imported products often arrive with none.
- Install only the apps that replace a plugin you actually used. A migration is the cheapest moment to drop the extras, and every app you skip is one less script on the page. Our guide on [why Shopify stores get slow](/blog/why-is-my-shopify-store-slow) explains what apps cost in speed.

## Step 8: test, then switch the domain

Before the domain moves:

- Place test orders for a simple product, a variable product, a discounted order and an international order if you ship abroad.
- Open 20 of your old top URLs on the Shopify preview domain and confirm each redirect lands on the right page.
- Check that product counts, prices and stock match the old store for your top 50 products.
- Check that customer emails arrive (order confirmation, shipping update) and come from your domain.

Shopify's guide says to set up redirects before you transfer the domain. On launch day:

1. Connect the domain to Shopify and remove the store password.
2. Submit Shopify's sitemap (yourdomain.com/sitemap.xml) in Google Search Console. Google can't read it while the store is password protected.
3. Run the redirect test again on the live domain.
4. Keep the old WooCommerce site and its database backed up and offline. Don't delete it for a few months in case you find data you missed.

## Step 9: the first 30 days after launch

- Check Search Console's Pages report weekly for new 404s and add redirects for any old URL that still gets hits.
- Compare organic clicks to your top pages with the same weeks before the move. A dip in the first weeks is normal per Google's guidance. A page that loses all its traffic usually has a broken or wrong redirect.
- Watch conversion rate and checkout completion. If they drop, test the checkout on a phone before blaming the theme.

## Should you do it yourself?

A small catalogue with simple products, no subscriptions and fewer than a few hundred URLs is a reasonable DIY job with Shopify's free tools and a free afternoon for the redirect map. The jobs that need more care are the ones with products that have more than 3 attributes, custom plugins with no Shopify equivalent, subscriptions, a multilingual site, or years of blog content ranking in Google.

If you hire help, ask who builds and tests the redirect map and what happens if traffic to a top page drops after launch. Our list of [questions to ask before hiring a web agency](/blog/questions-to-ask-before-hiring-a-web-agency) covers the rest.

## Moving from WooCommerce?

We build and migrate Shopify stores, including the redirect map, data checks and launch. Send us your store link and roughly how many products and pages you have through the [contact page](/contact), and we'll tell you what your migration involves and which parts you could do yourself.
