# Portfolio 2025 · Alexander X. Malpica Pérez

> A modern, bilingual software engineering portfolio built with **Next.js, TypeScript, and Material UI** to showcase projects, technical skills, certifications, and professional experience.

---

## ✨ Features

- Dark / Light theme support
- English / Spanish language switch
- Project showcase with filtering and search
- Technical stack visualization
- Experience and certifications sections
- Responsive design for all devices
- Contact form powered by Resend API

---

## 🛠 Tech Stack

### Frontend

- Next.js (App Router)
- React
- TypeScript
- Material UI

### Backend / Services

- Next.js API Routes
- Resend (Email API)

### Development Tools

- ESLint
- Prettier
- GitHub
- Vercel

---

## 🗂 Architecture

```
src
├── app
├── components
├── data
├── i18n
├── types
└── theme
```

Key principles:

- Clean architecture
- Data separated from translations
- Reusable components
- Strong TypeScript typing

---

## 🌐 Internationalization

Custom i18n system supporting **English** and **Spanish**.

Translations are managed in:

```
/i18n/en.ts
/i18n/es.ts
```

---

## 📁 Projects Section

- Featured projects
- Filter by status & technology
- Keyword search
- Each project includes: live demo, GitHub repo, tech stack, and description

---

## 📬 Contact

The contact form uses **Resend API** to send messages directly to the portfolio owner.

Environment variables required:

```env
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
```

---

## 🚀 Deployment

Designed to be deployed on **Vercel**.

```bash
npm run build
npm run start
```

---

## ✅ TODO

### 📱 Mobile Responsiveness

- [ ] Review typography scale on small screens
- [ ] Fix any horizontal overflow / scroll issues
- [ ] Optimize hero section layout for mobile

### ⚡ Performance

- [ ] Optimize images with `next/image` and proper `width`/`height`
- [ ] Enable lazy loading for below-the-fold images
- [ ] Add loading skeletons or suspense boundaries for dynamic sections
- [ ] Minimize unused CSS / JavaScript bundles

### ♿ Accessibility (a11y)

- [ ] Add `aria-label` to icon-only buttons and links
- [ ] Ensure keyboard navigation works across all interactive elements
- [ ] Ensure focus styles are visible

### 🎨 UI / UX Improvements

- [ ] Add smooth page transition animations
- [ ] Add scroll-reveal animations for sections
- [ ] Add a loading screen or skeleton on initial load

---

## 👤 Author

**Alexander Malpica**
Computer Engineering – University of Puerto Rico Mayagüez

Computer Engineering · Full Stack Development · Embedded Systems

---

## 📄 License

MIT License
