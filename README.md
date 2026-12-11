[🇧🇷 Português](README.pt-BR.md) · 🇺🇸 English

# 📞 Ticket Service System

A queue management system for service desks: visitors request a numbered ticket (common or priority), an attendant calls the next one, and a waiting-room screen shows and **announces by voice** the ticket being called.

**Live demo:** https://kaiquecerri.github.io/ticket-service/
> The interface is in Portuguese. To try it, open the **request** and **admin** screens in two tabs of the same browser and the **call screen** in a third (see below).

![Call screen](docs/screenshots/05-call-screen.png)

## How it works

The app has three screens that stay in sync with each other:

| Screen | Route | Who uses it |
|---|---|---|
| **Ticket request** | `#/novasenha` | the visitor at the entrance: picks *Common* (`C1`, `C2`…) or *Priority* (`P1`, `P2`…) and gets a number, with an estimated wait |
| **Administration** | `#/administracao` | the attendant: calls the next common or priority ticket |
| **Call screen (TV)** | `#/chamadas` | the waiting room: shows the ticket being called, the latest called ones and the queues, and announces the ticket by voice (Portuguese, then English, then the ticket) |

| Request | Administration |
|---|---|
| ![Request](docs/screenshots/02-request.png) | ![Administration](docs/screenshots/04-admin.png) |

> **No backend:** the queues live in the browser's `localStorage`, and the screens stay in sync through the `storage` event. This means they only talk to each other **in the same browser** (tabs of the same site). It is a demonstration project, not meant to run on several devices at once.

## Features

- Two queues (common and priority) with sequential numbering.
- Estimated waiting time from the queue size.
- Attendant screen that calls the next ticket from either queue.
- Call screen with the current ticket, the history of the latest calls and the next ones.
- Voice announcement through the browser's Speech Synthesis API.

## Tech stack

React 19, Vite, React Router (hash routes), Tailwind CSS 4 and the Web Speech API.

## Running locally

Requirements: Node.js 20+.

```powershell
npm install
npm run dev
```

Open the address Vite prints (note the `/ticket-service/` path) and use the three routes above.

Other scripts: `npm run build`, `npm run preview` and `npm run lint`.

## Deploy

Every push to `main` builds the app and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). Hash routes (`#/chamadas`) are used because GitHub Pages cannot serve client-side routes otherwise.

## Project structure

```text
src/
├── App.jsx             home with the three entry points
├── NovaSenha.jsx       ticket request screen
├── SenhaGerada.jsx     shows the generated ticket
├── Administracao.jsx   attendant screen (call next)
├── Chamadas.jsx        call screen (TV)
├── context/say.js      voice announcement
└── main.jsx            routes
```
