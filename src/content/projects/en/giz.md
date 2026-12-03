---
title: Giz
slug: giz
order: 5
featured: true
category: produtos
label: Project
meta: Own product · 2026
year: 2026
client: Own product, made for a teacher
role: Full stack design and development
status: Used every day
stack:
  - React 19
  - Vite
  - Firebase
  - React Router
  - Vercel
summary: A schedule and finance tracker made with care, tailored to a private tutor. It records each class's lessons, marks what has been taught and calculates how much she has to receive in the payment cycle.
cover: ../../../assets/projects/giz.png
video: ''
---

## The problem

A private tutor teaches several classes, at times that change during the week, and is paid per lesson hour in a cycle that doesn't close at the end of the month: it runs from the 21st of one month to the 20th of the next. Closing the cycle means knowing how many lessons were actually taught, which ones fell on holidays and how much that adds up to.

Giz was made exclusively for her: one person, using it every day, on the computer and sometimes on her phone.

## Decisions

- **Only what was taught counts.** Every lesson starts as pending and only counts once it is marked as taught. The amount to receive is the number of lessons taught times the hourly rate.
- **Configurable payment cycle**, by calendar month or by a fixed day, like the 21st to the 20th. The dashboard and the report follow the cycle, not the month.
- **Batch scheduling** with weekly recurrence, because the timetable repeats every week.
- **Holidays and events left out of the math.** Holidays are marked on the calendar, and activities that aren't lessons, like parent meetings, show up in the schedule and the report without counting toward the amount due.
- **Real-time Firebase**, with Firebase Auth sign-in and each account's data stored separately in Firestore.
- **Custom CSS, no framework**, with light and dark themes and AA contrast for text and status colors.

## The system

The week is the everyday screen: each lesson shows the time, the class and whether it was taught, and one click on a pending lesson marks it as taught.

In the month view, each day's dots show taught lessons in green and pending ones in yellow, and holidays appear in red. Picking a day lists its lessons and events in the side panel.

![November calendar with each day's lessons, the All Souls' Day and Black Consciousness Day holidays and the panel for the 12th with three lessons and a parent meeting](../../../assets/projects/giz/mes.png)

The report already comes with the current cycle's dates. It groups by class or by week, can hide pending lessons and shows classroom hours and the period's holidays, ready to copy or print as a PDF.

![Report for the 10/21 to 11/20 cycle with the total to receive, lessons taught, classroom hours, holidays and each class's lessons](../../../assets/projects/giz/relatorio.png)

In Classes, each class shows the month's lessons, how many were taught and how much it earned.

![Classes with the month's lessons, each one's progress and the amount billed](../../../assets/projects/giz/turmas.png)

On mobile, the menu turns into a drawer and the screens rearrange into a single column.

![Month calendar, report and classes on mobile, side by side](../../../assets/projects/giz/celular.png)

Screens with fictional data from a test account.

## Outcome

Giz is used every day by the teacher it was made for. Since it's a personal app with sign-in, there is no public link.
