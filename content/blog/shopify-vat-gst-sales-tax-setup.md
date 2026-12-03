---
title: "How to set up taxes on Shopify: VAT, GST and sales tax for the UK, EU, Canada, Australia and the UAE"
description: "Where Shopify's tax settings are, which tax service you can use, and the registration rules, rates and thresholds for the UK, EU, Canada, Australia and the UAE, checked against official sources."
date: 2026-12-03
category: Shopify
tags: Shopify taxes, VAT, GST, Sales tax, Cross-border ecommerce
image: assets/blog/shopify-vat-gst-sales-tax-setup.jpg
imageAlt: How to set up VAT, GST and sales tax on Shopify for the UK, EU, Canada, Australia and the UAE
author: Shahzeb Jan Gondal
---

Most guides on Shopify taxes are written for US sales tax. If you sell to the UK, the EU, Canada, Australia or the UAE, the rules work differently, and Shopify's settings work differently for each of them too.

This guide covers two things for each region: what the tax authority expects from you, and where to set it up in Shopify. Every rate and threshold below comes from the government's own website or Shopify's Help Center, checked on 3 December 2026. Rules change and depend on your business, so use this to prepare for a conversation with your accountant. It is not tax advice.

## The short version

| Region | Rate | You generally register when |
|---|---|---|
| UK | VAT 20% | UK business: over £90,000 in 12 months. Overseas seller: from the first sale |
| EU | Varies by country | EU seller: cross-border consumer sales over €10,000 a year switch you to the customer's rate |
| Canada | GST 5%, HST 13% to 15%, plus PST or QST in some provinces | Over C$30,000 in taxable sales (different rules for non-residents) |
| Australia | GST 10% | Overseas seller: A$75,000 of sales to Australia in 12 months |
| UAE | VAT 5% | UAE business: over AED 375,000 a year. Non-resident: no threshold in some cases |

Each row has conditions, and the sections below go through them, along with where to set each one up in Shopify.

## Step 1: know which tax service your store uses

All tax settings are under **Settings > Taxes and duties** in your Shopify admin. Before you add any registration, check which of Shopify's tax services you're on, because it decides what Shopify will do for you:

- **Shopify Tax** calculates tax automatically for sales to the US, EU, UK and Canada.
- **Basic Tax** is for stores based in Norway, Switzerland, Australia, New Zealand or Singapore. You enter your tax number and Shopify applies the rate.
- **Manual Tax** means you set the rates yourself. In other countries, including the UAE, this or a third-party tax app is what you'll be using.

A change in 2026 catches older guides out. In Canada, the UK and the EU, **Basic Tax is only available in regions your store was set up to collect tax in before 13 May 2026**. Newer stores have to use Shopify Tax or Manual Tax there. Shopify also warns that changing tax service can be permanent: if Basic Tax isn't available for a region and you save a different service, you can't switch back. ([Shopify: choosing a tax service](https://help.shopify.com/en/manual/taxes/shopify-tax/choose-tax-service))

### What Shopify Tax costs

Shopify Tax is free until your store passes 100,000 in lifetime global sales (in your pricing currency). After that, a fee applies to every order where Shopify Tax calculates tax:

| Region of sale | Basic, Grow, Advanced | Shopify Plus |
|---|---|---|
| United States | 0.35% | 0.25% |
| EU, UK, Canada | 0.25% | 0.15% |

The fee is capped at 0.99 per order. Stores created before 13 May 2026 also have an annual cap of 5,000 per region, and their free allowance reset every calendar year until 31 December 2026. From 1 January 2027 it counts lifetime sales instead, so an older store that has already passed 100,000 in lifetime sales may start paying in January. ([Shopify Tax pricing](https://help.shopify.com/en/manual/taxes/shopify-tax/pricing))

On a £60 UK order that comes to £0.15. That's small, but it's a cost per order, so put it in your margin calculations.

## United Kingdom: VAT

**The rules.** The standard rate is 20%. The 2026 Budget tables keep both the rate and the £90,000 registration threshold unchanged through April 2028. ([GOV.UK Budget 2026, Annex A](https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances))

- **UK-based business:** you must register once taxable turnover goes over **£90,000** in a rolling 12 months, or if you expect it to within the next 30 days. ([GOV.UK: register for VAT](https://www.gov.uk/register-for-vat))
- **Business based outside the UK:** you must register **regardless of turnover** if you supply goods or services in the UK. Goods you hold in the UK (say, at a fulfilment warehouse) have no threshold. ([GOV.UK](https://www.gov.uk/register-for-vat))
- **Goods shipped from abroad worth £135 or less:** the seller charges and accounts for UK VAT at the point of sale, so you need to be VAT registered. The exception is if everything you sell is zero-rated. ([GOV.UK: overseas goods sold directly to customers](https://www.gov.uk/guidance/vat-and-overseas-goods-sold-directly-to-customers-in-the-uk))
- **Goods over £135:** normal import VAT and customs apply at the border. Unless you collect duties at checkout, your customer pays on delivery.
- **B2B:** if a UK business customer gives you a valid VAT number, you don't charge VAT on goods sent from abroad. The customer accounts for it under the reverse charge.

**In Shopify:** go to **Settings > Taxes and duties**, click **United Kingdom** under Regional settings, click **Collect VAT**, enter your VAT number and save. If you sell to businesses, turn on the **Company VAT number** field in checkout and turn on VAT invoices. Automatic VAT number validation at checkout only works if you use Shopify Tax. ([Shopify: managing UK taxes](https://help.shopify.com/en/manual/taxes/uk/uk-tax-manage))

UK shoppers expect prices to include VAT. A £60 price at 20% VAT holds £10 of VAT (60 ÷ 120 × 20), so you keep £50 before any other costs.

## European Union: VAT, OSS, IOSS and the new €3 duty

Each EU country sets its own VAT rate. What matters is whether you're inside or outside the EU.

**If your business is in the EU:**

- If your cross-border sales to consumers in other EU countries stay at or below **€10,000 a year** (this year and last year combined), you can charge your home country's VAT. Once you go over, you charge the customer's country's rate. ([European Commission: One Stop Shop](https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en))
- With the **One Stop Shop (OSS)** you report all that cross-border VAT in one quarterly return, so you don't need to register in every country.

**If your business is outside the EU and ships in:**

- The **Import One Stop Shop (IOSS)** covers consignments worth **€150 or less**. You charge VAT at checkout, file monthly, and the parcel clears customs without the customer paying VAT at the door. A non-EU seller has to appoint an **EU-based intermediary** to use it. ([European Commission](https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en))
- Over €150, normal import VAT and customs duty apply.

**New in 2026: €3 customs duty on low-value parcels.** From **1 July 2026 until 1 July 2028**, goods in distance-sale consignments worth up to €150 pay a flat €3 customs duty **per item**. An "item" here means each different tariff classification, so quantity doesn't count. The Commission's own examples: five T-shirts in one parcel cost €3, while one T-shirt and one watch cost €6. It applies under every VAT scheme (IOSS, special arrangements or standard VAT), and the seller or importer pays it, not the customer. ([European Commission guidance](https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en))

On a €40 order with a T-shirt and a watch, that €6 is 15% of the order value. If you ship mixed baskets into the EU from outside, rework your pricing for it.

**In Shopify:** go to **Settings > Taxes and duties > Regional settings > European Union**. You have three options there:

1. **Collect VAT in an EU country** if you're registered locally in specific countries.
2. **Collect VAT cross-border > One Stop Shop (OSS) registration** if you've registered for OSS.
3. **Collect VAT cross-border > home country registration** if you're under the €10,000 threshold.

OSS only works in Shopify if your store uses Shopify Tax or Basic Tax. ([Shopify: setting up EU taxes](https://help.shopify.com/en/manual/taxes/eu/eu-tax-setup)) Shopify's EU setup guide doesn't describe an IOSS setting. If you ship into the EU from outside it, ask Shopify support and your carrier how your IOSS number gets onto the customs data before you start selling.

## Canada: GST, HST, PST and QST

Canada has a federal GST, and several provinces fold it into a single HST. Others add their own provincial tax on top. Rates from the Canada Revenue Agency:

| Province or territory | GST/HST | Provincial tax |
|---|---|---|
| Ontario | 13% HST | none |
| Nova Scotia | 14% HST (down from 15% on 1 April 2025) | none |
| New Brunswick, Newfoundland and Labrador, PEI | 15% HST | none |
| British Columbia | 5% GST | 7% PST |
| Manitoba | 5% GST | 7% RST |
| Saskatchewan | 5% GST | 6% PST |
| Quebec | 5% GST | 9.975% QST |
| Alberta, Yukon, NWT, Nunavut | 5% GST | none |

([CRA: GST/HST rates](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html))

**When to register:**

- **Store based in Canada:** register for GST/HST once taxable sales pass **C$30,000** over four consecutive calendar quarters, or in a single quarter.
- **Store based outside Canada:** Shopify says you generally need to register if you fulfil Canadian orders from a warehouse in Canada **and** your Canadian sales pass C$30,000 in 12 months. ([Shopify: Canada tax liability](https://help.shopify.com/en/manual/taxes/canada/canada-tax-liability)) The CRA's rules for non-resident sellers cover goods sitting in or shipped from Canada. ([CRA](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/digital-economy-gsthst/find-out-need-register/sales-goods-threshold-amounts.html)) Parcels shipped from abroad go through import rules, so confirm your position with the CRA or an accountant.
- **Provincial tax:** Shopify's guide notes that British Columbia, Manitoba and Saskatchewan have no general minimum sales threshold, so a liability can start with your first taxable sale there, subject to each province's other conditions. Quebec sets its own QST rules.

A C$100 order before tax costs the customer C$113 in Ontario, C$114 in Nova Scotia and C$105 in Alberta. In British Columbia it's C$105, plus another C$7 if you're registered for BC PST.

**In Shopify:** **Settings > Taxes and duties**, click **Canada**, then **Collect sales tax**, pick the region you're registered in and enter your number. If you've applied and are still waiting for it, leave the number blank. Repeat for each provincial registration. ([Shopify: setting up Canadian taxes](https://help.shopify.com/en/manual/taxes/canada/canada-tax-setup)) Canadian shoppers expect prices without tax, with the tax added at checkout.

## Australia: GST on low-value imported goods

**The rules**, from the Australian Taxation Office:

- GST is **10%**, which is one-eleventh of a tax-inclusive price. On an A$110 sale, A$10 is GST.
- "Low-value goods" are goods worth **A$1,000 or less** (customs value, excluding tobacco and alcohol) when the price is agreed.
- An overseas business must register once its sales connected with Australia reach **A$75,000 in a 12-month period**. Then it charges GST on low-value goods sold to Australian consumers at checkout.
- Businesses with no Australian presence can use the ATO's **simplified GST** system. Returns are quarterly, due on 28 October, 28 February, 28 April and 28 July.
- If an Australian business gives you its ABN and states it's GST-registered, you don't charge GST.

([ATO: GST when you sell to Australia](https://www.ato.gov.au/other-languages/information-in-other-languages/gst/goods-and-services-tax-gst-when-you-sell-to-australia))

**In Shopify:** Shopify Tax doesn't cover Australia. If your store is based in Australia, you use **Basic Tax**: **Settings > Taxes and duties**, click your country, **Collect sales tax**, enter your ABN. ([Shopify: setting up Basic Tax](https://help.shopify.com/en/manual/taxes/registration/setup)) If you're based elsewhere and registered for simplified GST, Australia is a Manual Tax region for you. Check the 10% rate is there and that prices for the Australian market show tax included, because Australian shoppers expect that.

## United Arab Emirates: VAT

**The rules**, from the Federal Tax Authority and the UAE government portal:

- VAT is **5%**. An AED 210 tax-inclusive price holds AED 10 of VAT (210 ÷ 105 × 5).
- A UAE business **must register** once taxable supplies and imports pass **AED 375,000** over the last 12 months, or if it expects to within the next 30 days. It **may register** voluntarily above **AED 187,500**. ([FTA: registration for VAT](https://tax.gov.ae/en/taxes/Vat/vat.topics/registration.for.vat.aspx))
- A **non-resident business** making taxable supplies in the UAE must register **regardless of value** where no other person is obliged to pay the tax. ([u.ae: register for VAT](https://u.ae/en/information-and-services/finance-and-investment/taxation/vat/valueaddedtaxvat))

The tax rules apply across the UAE, but trade licensing and some practical requirements differ between emirates and free zones. If you're setting up a company there, get advice from your free zone authority or a UAE tax agent.

**In Shopify:** Shopify Tax doesn't cover the UAE, so you'll be on **Manual Tax**. In **Settings > Taxes and duties**, open the UAE under **Tax regions** and check the rate is 5%. If the UAE isn't in the list, check that it's included in one of your markets. Manual rates don't update themselves when the law changes; you have to click **Reset to default tax rates** to refresh them. ([Shopify: manual tax settings](https://help.shopify.com/en/manual/taxes/manual-tax-settings))

## Tax-inclusive prices and the margin you don't see

The UK, the EU and Australia (among others) expect tax-inclusive prices, while Canada and the US expect tax added at checkout. You can set this per market: **Markets >** your market **> Duties and import taxes**, then choose **Dynamic** under Taxes, so each customer sees prices the way they expect. ([Shopify: tax-inclusive pricing](https://help.shopify.com/en/manual/international/tax-inclusive))

The trap is a single tax-inclusive price across countries with different VAT rates. The shelf price stays the same, but what you keep changes:

| Shelf price (incl. VAT) | VAT rate | VAT inside the price | You keep |
|---|---|---|---|
| €49.00 | 19% | €7.82 | €41.18 |
| €49.00 | 25% | €9.80 | €39.20 |

That's €1.98 less per sale in the higher-VAT country, around 5% of your net revenue, before shipping or the €3 duty. When you price a market, start from the net amount you need and add tax on top. To run these numbers for your own prices and rates, use Fiscora's free [VAT and GST calculator](https://getfiscora.com/calculators/vat-gst?utm_source=avoradigital&utm_medium=referral&utm_campaign=blog_shopify_tax).

If you sell in several currencies and want to see what each market really leaves you after tax, fees and shipping, we wrote about [building a multi-currency profit dashboard](/blog/multi-currency-profit-dashboard).

## Mistakes we see in Shopify tax setups

1. **Collecting tax before you're registered.** Only switch on collection in a region once you hold a registration there. Tax collected without one has nowhere proper to go, and your invoices will be wrong.
2. **Registered, but collection not switched on.** The opposite problem. Once you're registered, the tax authority expects the tax on your sales, so anything you didn't charge comes out of your margin.
3. **Switching tax service without checking.** In Canada, the UK and the EU, leaving Basic Tax can be a one-way move.
4. **Mixing services in the EU and UK.** Shopify warns that combining Manual Tax with Basic Tax or Shopify Tax there can stop duties from being collected properly.
5. **Old manual rates.** Nova Scotia's HST fell from 15% to 14% on 1 April 2025. Manual rates don't follow changes like that on their own.
6. **No HS codes.** Shopify needs HS codes and country of origin on products to calculate duties at checkout. They also decide which EU parcels pay €3 and which pay €6.
7. **Forgetting B2B.** Business customers in the UK, EU and Australia often expect to buy without VAT or GST once they give you a valid number. Add the VAT number field and VAT invoices if you sell to them.

## Where to go from here

If you're still choosing countries, read our guide on [how to sell internationally on Shopify](/blog/how-to-sell-internationally-on-shopify) first. It covers markets, currencies, shipping and duties, and pairs with this one.

If you'd like us to check your tax and duty settings before you open a new market, or to set up markets, tax-inclusive pricing and HS codes properly, [get in touch](/contact?service=shopify). We set up the store side. Your accountant should confirm your registrations.
