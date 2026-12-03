---
title: TakeOne
slug: takeone
order: 6
featured: true
category: produtos
label: Project
meta: Own product · 2026
year: 2026
client: Own product
role: Product, design and development
status: Not in use yet
stack:
  - React 19
  - Vite
  - Supabase
  - Google Calendar
summary: A CRM for filmmakers and video production companies. It brings clients, packages, prices, shoot schedule, deliveries and payments into one place, instead of spreadsheets and WhatsApp.
cover: ../../../assets/projects/takeone.png
video: ''
---

## The problem

I noticed that some filmmakers struggle to stay organized: clients, agreed prices, shoot dates and what has already been delivered end up scattered across spreadsheets and WhatsApp chats. TakeOne was built for that, so they can organize themselves by client, by price and by calendar, all in the same place.

## Decisions

- **Supabase with RLS on every table** (`user_id = auth.uid()`), so each user only sees their own data, even with everyone in the same database.
- **Two-way sync with Google Calendar**, with tokens encrypted (AES-256) in an Edge Function, because filmmakers already use Google's calendar.
- **Optimistic updates:** the screen changes immediately and rolls back if saving fails, because the app needs to be fast between one shoot and the next.
- **Proposals and receipts generated as PDFs in the browser**, without depending on a server for it.

## The system

The dashboard shows the month's expected revenue, the week's shoots, alerts for packages that need renewal or have an outstanding balance, and revenue for the last six months.

In Clients & Packages, each client has their package history, video progress and a moodboard of references.

![Client details with the active package, the videos edited, delivered and posted, and the visual references](../../../assets/projects/takeone/clientes.png)

The calendar brings together the month's shoots, with each one's status, and can be connected to Google Calendar.

![November calendar with each client's shoots marked by status](../../../assets/projects/takeone/calendario.png)

The production pipeline follows each video from editing to publishing and flags what is overdue.

![Production pipeline with the videos, the client, each one's status and the due date](../../../assets/projects/takeone/pipeline.png)

In Payments, the filmmaker sees what's expected, what's been received and what's still to come, with the history of each contract.

![Payments screen with the month's expected amount, received amount, amount due and active contracts](../../../assets/projects/takeone/pagamentos.png)

Screens with fictional data from a demo account.

## Outcome

TakeOne is not in use yet.
