---
title: Shifts and days off
slug: escalas-e-folgas
order: 3
featured: true
category: sistemas
label: Project
meta: Client · OIG · 2026
year: 2026
client: OIG
role: Full stack development
status: Requested by HR · no production date yet
stack:
  - React 19
  - TypeScript
  - Hono
  - MariaDB
  - PWA
summary: A shifts and days-off app requested by HR to replace the monthly spreadsheet sent over WhatsApp. Every employee can plan their month, see their vacations and request a day off or a shift change, with everything recorded in the system.
cover: ../../../assets/projects/escalas-e-folgas.png
video: ''
---

## The problem

The monthly schedule is a spreadsheet that HR puts together and sends on WhatsApp. The goal is to standardize schedules and let any employee plan their own month.

From now on, people on a fixed rotation, such as 12x36, can see the coming months and their vacations, request a day-off swap and follow everything in the system, with the details of each day.

## Decisions

- **Schedules that calculate themselves.** Rule-based rotations, like 12x36 and 5x2 with weekends off, come out ready. The ones that depend on choices get a generated draft that HR adjusts by clicking or dragging the days off.
- **Controlled publishing.** Until HR publishes the month, employees see "Being prepared". Changes made afterwards are kept until HR saves them, and only then is the employee notified.
- **Requests within rules.** Days off, early starts and break changes follow deadlines and limits per city, and HR sees the day's coverage before approving.
- **Installable app (PWA)**, with phone notifications and schedule export to the device calendar.
- **Access per page and per city**, so each admin only sees what concerns them.

## The system

### For employees

On the home screen, employees see today's shift, their next day off, the whole week and their requests.

![Employee home screen with today's shift, the next day off, the week and open requests](../../../assets/projects/escalas-e-folgas/inicio.png)

People on a fixed rotation already see the following months, calculated from the rotation rule and with vacations included, even before HR publishes the month.

![October calendar marked as a forecast, with the employee's shifts, days off and vacation days](../../../assets/projects/escalas-e-folgas/escala.png)

To request a day off, an early start or a break change, the calendar only shows the days that can be chosen.

![New request form with the day off, early start and break change types, and the calendar with available days](../../../assets/projects/escalas-e-folgas/pedido.png)

On mobile, navigation moves to a bar at the bottom of the screen.

![Home screen and monthly calendar on mobile, side by side](../../../assets/projects/escalas-e-folgas/celular.png)

### For HR

On the schedule board, HR sees a city's whole month, with each person's days off, the daily limit of days off and the alerts.

![Monthly schedule board with each employee's days off, grouped by rotation type](../../../assets/projects/escalas-e-folgas/quadro.png)

Before approving a request, HR sees how many people are working and how many are off on the requested day and the days around it.

![Details of a day-off request with the day's coverage and buttons to approve, decline or suggest another date](../../../assets/projects/escalas-e-folgas/solicitacao.png)

Screens with fictional data from the demo environment.

## Outcome

The app was requested by HR and is not in production yet. For now, there is no date set for it to go live.
