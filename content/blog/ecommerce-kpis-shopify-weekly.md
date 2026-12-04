---
title: "Ecommerce KPIs: the 8 numbers every Shopify store owner should check every week"
description: "Eight Shopify KPIs worth 20 minutes every Monday: the formula for each, where to find it in Shopify, and one worked example that shows how a busy week can still lose money."
date: 2026-12-04
category: Shopify
tags: Ecommerce KPIs, Shopify analytics, Profit, ROAS, Cash flow
image: assets/blog/ecommerce-kpis-shopify-weekly.jpg
imageAlt: The 8 ecommerce KPIs a Shopify store owner should check every week
author: Shahzeb Jan Gondal
---

Most lists of ecommerce KPIs give you 15 to 25 metrics and a one-line definition for each. That's fine for a glossary. It doesn't help when you sit down on a Monday morning with 20 minutes and want to know whether last week made money.

This post covers eight numbers. For each one you get the formula, where to find the inputs in Shopify, and the same example store worked through from start to finish, so you can see how the numbers affect each other. The example ends with a week that looked healthy in the Shopify dashboard and lost $332.50.

The example store and every figure in it are made up for illustration. Use your own numbers. Shopify's definitions below come from the [Shopify Help Center](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/analytics-fields), checked on 4 December 2026.

## Why weekly

Daily numbers swing too much on a small store. One influencer post or one slow shipping day moves them, and you end up reacting to noise. Monthly numbers are steadier, but if your ad spend went unprofitable on the 3rd, a monthly review finds out four weeks and a lot of money later. A week is long enough to smooth out the noise and short enough to change something before it costs you much.

Pick one day, look at the previous seven days (Monday to Sunday works), and compare against the week before and the same week last year if you have it.

## The example store

Here's the week we'll work through, in US dollars:

| Input | Last week |
|---|---|
| Online store sessions | 12,000 |
| Orders | 216 |
| Sales after discounts | $15,120 |
| Product cost per order (average) | $24.00 |
| Shipping and packaging per order (free shipping offered) | $8.00 |
| Payment processing (assumed 3% of the order) | $2.10 |
| Pick, pack and fulfilment per order | $3.00 |
| Ad spend (Meta and Google) | $5,000 |
| Revenue the ad platforms claimed | $12,000 |
| Orders refunded | 11 |
| Fixed weekly costs (apps, staff, software, rent) | $2,000 |

## 1. Conversion rate

**Formula:** orders ÷ sessions × 100.

Shopify defines it as the percentage of online store sessions that completed checkout. You'll find it on the Analytics overview.

**Example:** 216 ÷ 12,000 = **1.8%**.

Don't chase someone else's benchmark here. Conversion rate depends on price, traffic source and product type, so compare against your own previous weeks. If it falls, look at what changed: a new traffic source, a theme or app update, a slower product page, a stock-out on a best seller. Page speed is one to check early, and we covered how in [why is my Shopify store slow](/blog/why-is-my-shopify-store-slow).

## 2. Average order value (AOV)

**Formula:** (gross sales − discounts) ÷ orders.

That's Shopify's own definition. It excludes post-order adjustments such as returns, so AOV won't move when refunds come in.

**Example:** $15,120 ÷ 216 = **$70.00**.

AOV matters because most of your per-order costs barely change with order size. Shipping, packaging and fulfilment cost about the same on a $70 order and a $90 one, so every extra dollar of AOV is mostly margin. Watch it next to discount use. If AOV went up because you ran a "spend $100, get 15% off" offer, check the margin before you celebrate.

## 3. Gross margin

**Formula:** (net sales − cost of goods sold) ÷ net sales × 100.

Shopify reports this in its profit reports, with one condition that catches a lot of stores out: profit is only reported for products and variants that had a **cost per item** recorded at the time they were sold. The cost is saved on the order when the order is created, so adding costs today won't fix last month's report. If you've never filled in cost per item (it's in the Price section of each product and variant), your profit reports are missing those sales. ([Shopify: profit reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports), [cost per item](https://help.shopify.com/en/manual/products/details/product-pricing/cost-per-item))

**Example:** ($70 − $24) ÷ $70 = **65.7%**.

A 65.7% gross margin sounds comfortable. It leaves out shipping, payment fees, fulfilment and ads, which is why the next number matters more. To check margin and markup on a single product, use Fiscora's [profit margin calculator](https://getfiscora.com/calculators/profit-margin?utm_source=avoradigital&utm_medium=referral&utm_campaign=blog_weekly_kpis).

## 4. Contribution margin per order

**Formula:** AOV − product cost − shipping and packaging − payment fees − fulfilment − (ad spend ÷ orders).

This is the money each order actually leaves you to pay for fixed costs and profit. Shopify doesn't report it, because Shopify doesn't know your ad spend, your real shipping cost or your 3PL invoice. You have to put it together yourself.

Work it out in two steps:

| Line | Per order |
|---|---|
| AOV | $70.00 |
| − Product cost | $24.00 |
| − Shipping and packaging | $8.00 |
| − Payment processing | $2.10 |
| − Fulfilment | $3.00 |
| **Contribution before ads** | **$32.90 (47%)** |
| − Ad spend per order ($5,000 ÷ 216) | $23.15 |
| **Contribution after ads** | **$9.75** |

So the 65.7% gross margin turns into $9.75 per order once everything variable is paid. Across 216 orders that's $2,106 for the week.

Now compare it with fixed costs. At $2,000 a week, this store needs 206 orders at $9.75 just to break even ($2,000 ÷ $9.75, rounded up). It got 216, so ten orders of headroom. Fiscora's [break-even calculator](https://getfiscora.com/calculators/break-even?utm_source=avoradigital&utm_medium=referral&utm_campaign=blog_weekly_kpis) does this sum for you, and its [Shopify profit calculator](https://getfiscora.com/calculators/shopify-profit-calculator?utm_source=avoradigital&utm_medium=referral&utm_campaign=blog_weekly_kpis) works out profit per order from your own fees and costs.

Fiscora also has a longer piece on [why online store sales and real profit drift apart](https://getfiscora.com/blog/online-store-sales-vs-real-profit?utm_source=avoradigital&utm_medium=referral&utm_campaign=blog_weekly_kpis) if you want to go deeper on this.

## 5. ROAS and break-even ROAS

**Formulas:**

- ROAS = revenue from ads ÷ ad spend
- Break-even ROAS = AOV ÷ contribution before ads (the same as 1 ÷ contribution margin %)

Break-even ROAS is the ROAS at which an ad-driven order pays for its own ad cost and nothing more. Above it, ads add contribution. Below it, every sale from ads loses money before you've paid a single fixed cost.

**Example:** contribution before ads is $32.90 on a $70 order, so break-even ROAS is $70 ÷ $32.90 = **2.13**.

The ad platforms claimed $12,000 from $5,000, a ROAS of 2.4. That's above 2.13, but only just. A small rise in shipping costs or a bigger discount would push break-even above what the ads deliver.

Two things to keep in mind:

1. **Platform ROAS is the platform's own count.** Meta and Google each claim the sales they think they caused, and both can claim the same order. Check it against blended ROAS (sometimes called MER): total sales ÷ total ad spend. Here that's $15,120 ÷ $5,000 = 3.02. If platform ROAS keeps rising and blended ROAS doesn't, the platforms are taking credit for sales you'd have made anyway.
2. **Break-even ROAS changes with your costs.** A UK store with a £45 AOV, £14 product cost, £4.50 shipping, £1.35 payment fees and £2 fulfilment keeps £23.15 before ads, so its break-even ROAS is £45 ÷ £23.15 = **1.94**. Raise the product cost by £3 and it moves to 2.23. Recalculate whenever a supplier, carrier or discount changes.

Fiscora's [ROAS calculator](https://getfiscora.com/calculators/roas-calculator?utm_source=avoradigital&utm_medium=referral&utm_campaign=blog_weekly_kpis) works out both numbers, and its post on [break-even ROAS](https://getfiscora.com/blog/break-even-roas?utm_source=avoradigital&utm_medium=referral&utm_campaign=blog_weekly_kpis) goes through the theory.

## 6. Refund rate

**Formula:** orders refunded ÷ orders × 100. Track the value version too: refunded amount ÷ sales.

**Example:** 11 ÷ 216 = **5.1%**, or $770 of $15,120.

That looks small. Here's what it does to the week. Assume each refunded item comes back in sellable condition, so you recover the $24 product. You still lose the $32.90 contribution you'd counted on that order, plus a $7 return label if you pay for returns. Whether your payment provider returns its fee on a refund depends on the provider, so the example assumes it doesn't.

| Line | This week |
|---|---|
| Contribution after ads | $2,106.40 |
| − Refunds (11 × ($32.90 + $7.00)) | $438.90 |
| − Fixed costs | $2,000.00 |
| **Result** | **−$332.50** |

216 orders, $15,120 in sales, a 2.4 ROAS in Ads Manager, and the week lost $332.50. Ten orders of headroom disappeared under eleven refunds. If an item comes back damaged, you lose the $24 product cost as well.

Track the reason for each refund, not just the count. "Wrong size" points at the size guide. "Not as described" points at photos and copy. "Arrived late" points at the carrier.

## 7. Repeat purchase rate

**Formula:** customers with two or more orders ÷ all customers in the period × 100.

Shopify reports a close cousin, **returning customer rate** (returning customers ÷ customers). A single week is too short for either to mean much, so look at a rolling 90 days each week and watch the direction.

**Example:** in the last 90 days, 408 of 2,400 customers ordered more than once, so **17%**.

This number decides how much you can afford to pay for a first order. A repeat order usually costs little or nothing in ads, so its contribution is closer to $32.90 than $9.75. If your repeat rate is rising, you can accept a thinner margin on first orders. If it's falling, your ad-driven first orders need to pay their own way.

## 8. Cash runway

**Formula:** cash in the bank ÷ net cash going out per week.

Profit and cash are different things. Shopify Payments pays out on a delay, inventory gets paid for weeks before it sells, and ad platforms charge your card whether the orders have paid out or not. A store can show a profit and still run out of money.

**Example:**

| Line | This week |
|---|---|
| Cash in (payouts received) | $14,200 |
| Cash out: ads | $5,000 |
| Cash out: inventory purchase order | $7,500 |
| Cash out: shipping and packaging | $1,728 |
| Cash out: fulfilment | $648 |
| Cash out: fixed costs | $2,000 |
| **Net cash out** | **$2,676** |

With $42,000 in the bank, that's $42,000 ÷ $2,676 = about **15.7 weeks** of runway at this rate. The inventory order is the big item, so one week isn't the whole story. Average the last four weeks, and add the next purchase order you know is coming. Fiscora's [cash flow calculator](https://getfiscora.com/calculators/cash-flow?utm_source=avoradigital&utm_medium=referral&utm_campaign=blog_weekly_kpis) lays out the months ahead from your own inflows and outflows.

## Your weekly scorecard

Copy this into a spreadsheet and fill one column per week.

| Number | Formula | Where to get it | If it moves the wrong way |
|---|---|---|---|
| Conversion rate | Orders ÷ sessions | Shopify Analytics | Check traffic mix, page speed, stock, recent theme or app changes |
| AOV | (Gross sales − discounts) ÷ orders | Shopify Analytics | Check discounts, bundles, free-shipping threshold |
| Gross margin | (Net sales − COGS) ÷ net sales | Shopify profit reports (needs cost per item) | Check supplier prices and discount depth |
| Contribution per order | AOV − all variable costs − ad spend per order | Your spreadsheet | Find which cost line grew |
| ROAS vs break-even ROAS | Ad revenue ÷ spend, against AOV ÷ contribution before ads | Ad platforms plus your spreadsheet | Cut or fix campaigns below break-even |
| Refund rate | Refunded orders ÷ orders | Shopify orders and sales reports | Read refund reasons, fix the top one |
| Repeat purchase rate | Repeat customers ÷ customers (rolling 90 days) | Shopify customer reports | Check post-purchase emails and stock of reorderable items |
| Cash runway | Cash ÷ weekly net cash out | Bank and payout reports | Delay or shrink the next purchase order |

## Reading them together

The numbers explain each other, so read them as a set:

- **Conversion down, AOV up:** often a discount threshold or bundle that only some shoppers reach. Check whether total contribution went up or down.
- **ROAS steady, contribution down:** a cost changed under you. Look at shipping, the supplier invoice or discount codes.
- **Sales up, cash down:** usually inventory. Fine if it's planned. A problem if it's a reorder of something that isn't selling.
- **Refunds up after a product page change:** the new photos or copy promise something the product doesn't deliver.

If you sell in more than one currency, all eight get harder to read, because the same order is worth a different amount in your currency depending on the exchange rate that day. We wrote about [building a multi-currency profit dashboard](/blog/multi-currency-profit-dashboard) for that case.

## Getting this set up

Most of this is a spreadsheet and 20 minutes a week. The hard part is the first setup: entering cost per item on every variant, agreeing what counts as a shipping or fulfilment cost, and pulling ad spend in the same date range as your Shopify sales.

If you'd rather have it as a dashboard that updates itself from Shopify and your ad accounts, that's work we do. [Tell us about your store](/contact) and we'll say whether a dashboard is worth it at your size or whether the spreadsheet is enough.
