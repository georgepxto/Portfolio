---
title: Veras Clin
slug: veras-clin
order: 0.5
featured: true
category: sites
label: Project
meta: Client · Parnaíba, PI · 2026
year: 2026
client: Dr. José Veras · Veras Clin
role: Design and development
status: Live
stack:
  - React 19
  - Vite
  - CSS
  - Vercel
  - Local SEO
summary: Website for the practice of Dr. José Veras, a dentist in Parnaíba. It takes patients from Instagram to an appointment booked on WhatsApp, with a quiz that writes the message, emergency care and local SEO.
url: https://www.verasclin.com.br
cover: ../../../assets/projects/veras-clin.jpg
video: ''
---

## The problem

Dr. José Veras is an implant dentist in Parnaíba and works at Veras Clin. All contact with patients went through Instagram: people looking for a dentist in the city could not find the practice on Google, and those who came from his profile had to ask in a DM what he did, where he was and how to book.

He was my first local client. The brief was a website that carried the same trust as his Instagram and led patients to book an evaluation on WhatsApp, which is answered by his secretary.

## Decisions

- **Identity taken from Dr. José's Instagram.** A dark background, gold, an elegant serif and his signature, which opens the site in a short animation.
- **React 19 with Vite and plain CSS**, with the HTML generated at build time so the page opens fast and can be read by Google.
- **Booking always through WhatsApp.** Every button opens the chat with a ready-made message for the secretary, with no form and no sign-up.
- **A four-step evaluation quiz.** Patients say what they want to fix and, at the end, the message goes written to the practice's WhatsApp.
- **Emergency care in plain sight.** A bar at the top for anyone in pain and a notice with the emergency visit price before WhatsApp opens.
- **Local SEO for Parnaíba**, with dental practice structured data, a sitemap, and the title and description generated at build time from the same data as the site.
- **Content in a single file.** Contact details, hours, treatments, cases and videos live in one data file. Empty fields stay hidden until they are filled in.
- **Its own domain**, verasclin.com.br, registered at Registro.br and deployed on Vercel.

## The system

The home page introduces Dr. José, the main treatments and WhatsApp booking right on the first screen.

![Home page with the headline Implants and veneers in Parnaíba, Dr. José Veras's photo and the booking buttons](../../../assets/projects/veras-clin.jpg)

The quiz asks what the patient wants to fix and builds, on the side, the message that will go to WhatsApp.

![Four-step evaluation quiz, with the treatment options and a preview of the WhatsApp message](../../../assets/projects/veras-clin/quiz.jpg)

Treatments are listed: each one opens with an explanation, a video from the practice and a button to book an evaluation.

![Treatment list with Guided surgery open, its video and the Book an evaluation button](../../../assets/projects/veras-clin/tratamentos.jpg)

The FAQ gathers the questions Dr. José hears most at the practice, opening one at a time.

![Section Questions Dr. José hears most, with the question Does an implant hurt open](../../../assets/projects/veras-clin/duvidas.jpg)

The site also has before and after results, Google reviews, videos that play on the site itself, opening hours with an open or closed notice, and the practice's map.

On mobile, where most people from Instagram arrive, the menu opens full screen and WhatsApp is always at hand.

![On mobile, side by side: the home page, the evaluation quiz and the treatment list](../../../assets/projects/veras-clin/celular.jpg)

## Result

The website is live at verasclin.com.br.
