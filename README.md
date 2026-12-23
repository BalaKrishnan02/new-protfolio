# Balakrishnan S. — Developer Portfolio

Dark-first Bento Grid 2.0 + Modern Brutalist developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Setup for Verified Personal Assets & Links

1. **Install & Run Locally**
   ```bash
   npm install
   npm run dev
   ```

2. **Add Your Verified Profile Assets**
   - Portrait photograph: `public/assets/profile.jpg`
   - Resume PDF: `public/assets/resume.pdf`
   - Optional project screenshots: `public/assets/projects/<slug>.png`
   - Certificate PDFs / images: `public/assets/certificates/*.pdf` (matching `src/data/achievements.js`)

3. **Connect Verified Links & GitHub Telemetry (`.env`)**
   Copy `.env.example` to `.env` and fill in your verified values:
   ```env
   VITE_GITHUB_USERNAME=your-github-handle
   VITE_GITHUB_URL=https://github.com/your-github-handle
   VITE_LINKEDIN_URL=https://linkedin.com/in/your-handle
   VITE_PUBLIC_EMAIL=your-email@example.com
   ```

4. **Configure Real Contact Form Email Delivery**
   - **Option A — Serverless Backend (`api/contact.js`)**: Deploy to Vercel (or Node hosting) and set server-side environment variables `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (never prefixed with `VITE_`). Keep `VITE_CONTACT_API_URL=/api/contact`.
   - **Option B — Formspree**: Set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/...`
   - **Option C — EmailJS**: Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.

5. **Add Verified Project URLs**
   Open `src/data/projects.js` and add each project's real `demoUrl` and `repoUrl`.
