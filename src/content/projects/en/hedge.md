---
title: Hedge
slug: hedge
order: 4
featured: true
category: produtos
label: Project
meta: Own product · 2025
year: 2025
client: Own product
role: Built as a pair
status: Live · free and ad-free
stack:
  - React
  - TypeScript
  - Supabase
  - Tailwind
  - Vercel
summary: Personal and shared finance tracking. It shows your real balance, what will be left at the end of the month and what others owe you, because a split expense instantly becomes each person's charge.
url: https://gethedge.vercel.app/
cover: ../../../assets/projects/hedge.png
video: ''
---

## The problem

A typical expense tracker only records the user's share. When a bill is split with friends, the money goes out in full and comes back in pieces, and keeping track of who has paid becomes a separate list.

Hedge answers three questions in a few seconds: how much I have today, how much I'll have at the end of the month and how much I still have to receive.

## Decisions

- **Split and charge in the same account.** A split expense creates each person's charge under Receivables, and what they pay back goes into the balance and the end-of-month forecast. Editing or deleting the expense updates the charge.
- **Balance calculated, never typed.** Today's balance comes from the history: starting balance, plus income, minus expenses.
- **Fixed income only counts once confirmed**, with a record of early, late or different amounts, so the forecast never counts on money that hasn't arrived yet.
- **No bank integration.** The account starts with the balance the bank shows today, and the card is checked against the available limit and the next statement in the bank's app.
- **Row Level Security on Supabase**, so each person only sees their own data.
- **Tests on the money rules** with Vitest and end-to-end flows with Playwright.

## The system

The month's entries separate debit, credit, split and fixed expenses, with installments of up to 48 payments and a PDF report.

![Month's entries with credit, debit and fixed totals, the expense list and fixed expenses on the side](../../../assets/projects/hedge/lancamentos.png)

In People, everyone who splits expenses with you appears with how much they owe, adding up the month and open charges.

![People with the total they owe you, who owes the most and each person's amount](../../../assets/projects/hedge/pessoas.png)

The cards show each one's statement, the limit used and what's available.

![Cards with open statements, the combined limit and each card's usage](../../../assets/projects/hedge/cartoes.png)

On mobile, navigation sits in a bottom bar, with the add button in the center.

![Home, entries and people on mobile, side by side](../../../assets/projects/hedge/celular.png)

Screens with fictional data from a demo account.

## Outcome

Hedge is live at gethedge.vercel.app, free and ad-free.
