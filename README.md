# BytLearn — Frontend

Static web frontend for **BytLearn**, an NCERT-grounded NEET-UG preparation platform covering **Biology, Physics, and Chemistry** across **Classes 11 & 12 (79 chapters)**.

**Live App:** https://bytelearn-frontend.vercel.app/welcome.html

---

## Features
- **Welcome & Landing:** Editorial dark theme (`styles/theme.css`) with lime-green and blue accents, feature highlights, and quick navigation.
- **Authentication:** Registration, email OTP verification, login, logout, and forgot/reset password flows with loading indicators (`login.html`, `otp.html`).
- **Curriculum Dashboard:** Class → Subject → Chapter selector with direct access to Mock Tests (`dashboard.html`).
- **Learning Workspace (`learn.html`):**
  - **Summaries** with KaTeX math, Markdown tables, and direct links to official NCERT chapter PDFs.
  - **Flashcards** with flip animation, centered symmetrical previews, keyboard/arrow navigation, and scrollbar progress.
  - **Doubt Clearing** with multi-turn conversational continuity, natural greeting handling, chapter-aware grounding, and source page citations.
  - **Quick Quizzes** with NEET-standard MCQs, timer, server-authoritative grading, official **+4 / −1 / 0** marking, and post-submission explanations.
- **Mock Tests (`mock.html`):** Multi-chapter and subject-level Class 11 / 12 mock tests with NEET **+4 / −1 / 0** scoring, detailed analysis, and full PostgreSQL-backed **Test History**.
- **Profile & Progress (`profile.html`):** Auto-compressed profile photo upload, **Chapters Covered (X / 79)**, study streak, accuracy trends, strong/weak chapter analysis, deduplicated suggestions, and separated **Mock Tests vs. Chapter Quizzes** activity history.

---

## Architecture & Tech Stack
- **HTML / CSS / Vanilla JavaScript** with shared design system (`styles/theme.css`)
- **Vendor libraries (local):** `marked`, `DOMPurify`, and `KaTeX` (in `vendor/`)
- **API proxy (`vercel.json`):** Forwards API routes to the FastAPI backend on Render so HTTP-only session cookies remain same-origin.
- **Hosted on:** **Vercel**

Backend repository: https://github.com/ByteLearn-Team/bytelearn-backend
