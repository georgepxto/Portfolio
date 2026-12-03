---
title: Video platform
slug: plataforma-de-videos
order: 2
featured: true
category: sistemas
label: Project
meta: Client · OIG
year: 2025
client: OIG
role: Concept and development
status: In production
stack:
  - Node.js
  - Express
  - MySQL
  - JavaScript
summary: Training video platform. It trains employees with video courses and PDFs organized into modules, tracks each person's progress and brings together HR schedules, mentoring and reports.
cover: ../../../assets/projects/plataforma-de-videos.png
video: ''
---

## The problem

As the company grew, it became clear there was no standardized training. Building a system to bring everything into one place was my idea: video lessons, manuals and HR management on the same platform.

## Decisions

- **Videos on Google Drive instead of hosted on the platform**, because the company already kept its videos there, so there are no storage or bandwidth costs.
- **Front end in plain HTML, CSS and JavaScript, with no framework or build step**, because Express serves the files as they are and deploying on Plesk stays simple.
- **Training and HR in the same system**, with departments, schedules, days off, breaks and mentoring, because the team already logs in every day and everything stays in one place.
- **Per-page permissions set by the owner**, to give each admin only the screens they need, without full access.
- **Courses reopen on the lesson where the person stopped**, so they don't have to look for where they were.
- **Server-generated progress reports in PDF and spreadsheet**, so HR can track who completed each training.

## The system

Each course has the player, the lesson list and the PDF materials. The platform reopens the course on the lesson where the person stopped.

![Course page with the video player and the lesson list marked as watched, in progress and pending](../../../assets/projects/plataforma-de-videos/curso.png)

Admins track each person's progress in each course, with filters and reports.

![Statistics with total users, active courses, completed lessons, average progress and detailed progress per user](../../../assets/projects/plataforma-de-videos/estatisticas.png)

HR organizes people by department in a drag-and-drop kanban, with schedules, days off and breaks.

![Department kanban with the people on each team, the schedule and who is in that day](../../../assets/projects/plataforma-de-videos/rh-setores.png)

The owner decides, per account, which pages each admin can access.

![User creation modal with per-page permissions for restricted admins](../../../assets/projects/plataforma-de-videos/permissoes.png)

Screens with fictional data from the demo environment.

## Outcome

The problem was solved through standardization: training became the same for everyone, with the video lessons and manuals gathered on the platform.
