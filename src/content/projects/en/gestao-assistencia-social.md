---
title: Social assistance management
label: Case study
slug: gestao-assistencia-social
order: 1
featured: true
category: sistemas
meta: Proposal · Instituto OIG · 2026
year: 2026
client: Instituto OIG
role: Self-initiated · full stack development
status: Proposal · not adopted yet
stack:
  - NestJS
  - MariaDB
  - React
  - Vite
cover: ../../../assets/projects/gestao-assistencia-social.png
video: ''
summary: A system I built on my own initiative after spotting a need at Instituto OIG. It follows each beneficiary from registration to the renovation of their home. It validates CPF numbers, detects duplicate records, stores photos of every construction stage, shows heat maps by neighborhood and logs everything in an audit trail.
---

## The problem

This is a case study: the system was not commissioned. I saw that Instituto OIG needed to follow each beneficiary from the first registration to the delivery of their home renovation. That required reliable data, with no duplicate records, the history of every construction stage and a record of who made each change.

## Decisions

- **Own server on Hostinger Cloud**, instead of Supabase or Vercel, to have full control over the beneficiaries' data.
- **N1, N2 and N3 access levels**, so each team member only sees and changes what they need.
- **24-hour temporary users**, to grant one-off access without leaving accounts open.
- **CPF validation via API** at registration time, together with duplicate detection.
- **PDF and spreadsheet export**, for reports and accountability.

## The system

The overview map crosses the assistance records with each family's location and shows, as a heat map, the neighborhoods with the most actions.

![Overview map with a heat map of assistance actions over the neighborhoods of Teresina and filters by action type](../../../assets/projects/gestao-assistencia-social/mapa.jpg)

The beneficiary list brings together each family's CPF, neighborhood, status and assistance history, with filters and quick registration for community drives.

![Beneficiary list with masked CPF, neighborhood, vulnerability status and number of assistance records](../../../assets/projects/gestao-assistencia-social/beneficiarios.png)

Every creation or change goes into the audit trail, with the user, the record and the value before and after.

![Audit trail with user, action, table, before and after values, date and time](../../../assets/projects/gestao-assistencia-social/auditoria.png)

Screens with fictional data from the demo environment.

## Outcome

The system has not been adopted by the institute yet and is not in production.
