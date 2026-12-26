<p align="center">
  <img src="assets/bytlearn-frontend-banner.svg" alt="BytLearn Frontend — Editorial NEET-UG Learning Workspace" width="100%" />
</p>

<p align="center">
  <strong>Learn byte by byte — a calm, editorial dark-mode workspace for NCERT-grounded NEET-UG prep.</strong><br/>
  Biology, Physics &amp; Chemistry (Classes 11 &amp; 12) · <strong>79 chapters</strong> · Fast zero-build static frontend on Vercel.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=11151D" alt="Vanilla JS" />
  <img src="https://img.shields.io/badge/Math-KaTeX%20%2B%20marked-B6E645?style=flat-square&labelColor=11151D" alt="KaTeX & marked" />
  <img src="https://img.shields.io/badge/Security-DOMPurify-4F7BFF?style=flat-square" alt="DOMPurify" />
  <img src="https://img.shields.io/badge/Proxy-Vercel%20Rewrites-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/Backend-bytelearn--backend-60A5FA?style=flat-square" alt="Backend Repo" />
</p>

<p align="center">
  <a href="https://bytelearn-frontend.vercel.app/welcome.html"><strong>Open Live App</strong></a> ·
  <a href="https://github.com/ByteLearn-Team/bytelearn-backend"><strong>Backend Repo</strong></a>
</p>

---

## ✨ Overview

**BytLearn Frontend (`bytelearn-frontend`)** is the static web application for **BytLearn**, styled with a calm, low-fatigue editorial dark theme (`styles/theme.css`) using deep slate surfaces (`#11151D`), crisp lime-pastel accents (`#B6E645`), cobalt/cyan gradients (`#67E8F9` → `#60A5FA` → `#4F7BFF`), and warm sand highlights (`#E5C98B`).

> **Zero bundler overhead:** Pure HTML, CSS, and Vanilla JS with locally vendored `marked`, `DOMPurify`, and `KaTeX` — fast loads even on low-bandwidth connections.

---

## 🖥️ Pages & User Experience

| Page | Description |
| :--- | :--- |
| **`welcome.html`** | Editorial landing page with lime marquee ribbon, feature highlights, and quick navigation |
| **`login.html` & `otp.html`** | Registration, email **OTP verification**, login, logout, and forgot/reset password flows with loading indicators |
| **`dashboard.html`** | **Class → Subject → Chapter** curriculum selector with direct launch into **Mock Tests** |
| **`learn.html`** | Unified study workspace featuring **Summaries**, **Flashcards**, **RAG Doubt Clearing**, and **Quick Quizzes** |
| **`mock.html`** | Multi-chapter and subject-level Class 11 / 12 mock tests with **NTA +4 / −1 / 0** scoring and full **Test History** |
| **`profile.html`** | Auto-compressed avatar upload, **Chapters Covered (`X / 79`)**, study streak, accuracy trends, strong/weak chapter analysis, and separated **Mock Tests vs. Chapter Quizzes** history |
| **`legal.html`** | Terms & privacy information |

---

## 📚 Learning Workspace Highlights (`learn.html`)

- **Summaries:** Clean dark-mode reading typography with **KaTeX math rendering**, Markdown tables, and direct links to official NCERT chapter PDFs (**79 / 79** chapters).
- **Flashcards:** Smooth flip animations, centered symmetrical card previews, keyboard/arrow navigation, and scrollbar progress tracking (**817** cards).
- **RAG Doubt Clearing:** Multi-turn conversational continuity, natural greeting handling, chapter-aware grounding, and **page-level source citations**.
- **Quick Quizzes:** Timed NEET-standard MCQs with server-authoritative grading (**+4 / −1 / 0**) and post-submission explanations.

---

## 🏗️ Architecture & Proxy Flow

```mermaid
flowchart LR
    B["Browser<br/>HTML / CSS / Vanilla JS"] --> V["Vercel Hosting<br/>Static Assets + vendor/"]
    V -- "vercel.json rewrites" --> R["FastAPI Backend<br/>bytelearn-backend (Render)"]
    R --> DB[("Aiven PostgreSQL<br/>pgvector + Auth Sessions")]
```

**Why `vercel.json` proxy?** Forwarding API routes through Vercel keeps requests **same-origin**, so HTTP-only session cookies work securely across browsers without cross-site cookie friction.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Core UI** | HTML5, CSS3 (`styles/theme.css`), Vanilla JavaScript |
| **Typography** | `Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono` |
| **Rendering (Local `vendor/`)** | `KaTeX` (with local WOFF2 fonts), `marked`, `DOMPurify` |
| **Hosting & Edge Routing** | **Vercel** (`vercel.json` API proxy rewrites) |
| **Backend Integration** | [`bytelearn-backend`](https://github.com/ByteLearn-Team/bytelearn-backend) (FastAPI on Render) |

---

## 🚀 Local Preview

Serve the repository root with any static HTTP server:

```bash
# Python
python -m http.server 3000

# or Node (npx)
npx serve .
```

Copy `.env.example` if configuring custom API endpoints, and update `api-config.js` when pointing to a local FastAPI backend (`http://localhost:8000`).

---

## 📁 Project Structure

```text
bytelearn-frontend/
├── assets/
│   └── bytlearn-frontend-banner.svg   # Vector hero banner (pixel logo + UI preview)
├── styles/
│   └── theme.css                      # Calm editorial dark theme design system
├── vendor/
│   ├── katex.min.js / katex.min.css   # Local LaTeX math rendering + WOFF2 fonts
│   ├── marked.umd.js                  # Markdown parser
│   └── purify.min.js                  # DOMPurify XSS sanitization
├── welcome.html / landing.html        # Landing & onboarding pages
├── login.html / otp.html              # Auth & email OTP flows
├── dashboard.html                     # Class → Subject → Chapter selector
├── learn.html                         # Summaries, Flashcards, Doubts & Quick Quiz
├── mock.html                          # Full NEET mock tests & history
├── profile.html                       # Avatar, streaks, coverage & analytics
├── api-config.js                      # Backend API base configuration
├── vercel.json                        # Same-origin API proxy rewrites to Render
├── logo.png / favicon.png             # Brand icons
└── .env.example                       # Configuration template
```

---

<p align="center">
  Part of the <strong>ByteLearn-Team</strong> organization · Companion repo: <a href="https://github.com/ByteLearn-Team/bytelearn-backend">bytelearn-backend</a>
</p>
