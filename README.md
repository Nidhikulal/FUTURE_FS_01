# Nidhi U Kulal — Portfolio Website

A personal portfolio website built to showcase my skills, projects, and background as a Computer Science Engineering student and aspiring software developer. The site includes a fully functional contact form that emails visitor messages directly to my inbox, powered by a serverless backend function. This project was built as **Task 1 of the Future Interns internship program**.

**Live site:** [future-fs-01-delta-seven.vercel.app](https://future-fs-01-delta-seven.vercel.app)

---

## Table of Contents

- [About This Project](#about-this-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Sections of the Website](#sections-of-the-website)
- [Local Setup](#local-setup)
- [Environment Variables](#environment-variables)
- [Deployment (Vercel)](#deployment-vercel)
- [How the Contact Form Works](#how-the-contact-form-works)
- [Future Improvements](#future-improvements)
- [Contact](#contact)

---

## About This Project

This portfolio serves two purposes: it is my personal website showcasing my skills, projects, and background, and it was also built as Task 1 of the Future Interns internship program.

The goal was to create a clean, professional, single-page site that clearly communicates who I am, what I can build, and how to get in touch, in order to practice real frontend and backend development end to end.

---

## Features

- Fully responsive design — works cleanly on desktop, tablet, and mobile
- Smooth scrolling navigation between sections
- Interactive project cards showcasing real projects with tech stack tags
- A working contact form that sends real email notifications (not just a UI mockup)
- Custom dark theme with a hand-built design system (no CSS framework)
- Deployed as a single, unified live website

---

## Tech Stack

**Frontend**
- React (with Vite as the build tool)
- Plain, custom CSS (CSS variables for theming, no Tailwind/Bootstrap)
- JavaScript (ES6+)

**Backend / API**
- Vercel Serverless Functions (Node.js)
- [Resend](https://resend.com) — transactional email API used to send contact form submissions over HTTPS

**Tools & Deployment**
- Git & GitHub — version control
- Vercel — hosting for both the frontend and the serverless API, deployed together as a single project
- VS Code — development environment

---

## Project Structure

```
futureinternsproject1/
└── portfolio/
    ├── src/
    │   ├── App.jsx          → Main app component (all sections)
    │   ├── App.css          → Global styles and theme
    │   ├── data.js          → Project and skills data
    │   └── assets/          → Images (profile photo, icons)
    ├── api/
    │   └── contact.js       → Serverless function handling contact form submissions
    ├── public/
    ├── index.html
    ├── package.json
    └── vite.config.js
```

The frontend and the contact form's backend logic both live inside the `portfolio` folder and deploy together as a single Vercel project. The frontend calls `/api/contact` (a relative path within the same domain), which Vercel automatically runs as a serverless function — there is no separate backend server to host or maintain.

---

## Sections of the Website

**Home** — Introduction with name, role, a short bio, and social links (GitHub, LinkedIn, Instagram).

**Skills** — Technical skills grid and a categorized technology stack (Programming Languages, Frontend, Backend, Database, Tools).

**Projects** — A stack of project cards, each with a title, description, and tech stack tags, including projects built independently and through the Future Interns program.

**Contact** — Direct contact details (email, LinkedIn, location) alongside a working form. Submitting the form sends an email notification directly to my inbox.

---

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/Nidhikulal/FUTURE_FS_01.git
cd FUTURE_FS_01/portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file inside the `portfolio` folder:
```env
RESEND_API_KEY=your_resend_api_key
TO_EMAIL=your_email@example.com
```
See [Environment Variables](#environment-variables) below for where to get these.

### 4. Run the project locally

To preview the site and UI only (contact form won't send real emails this way):
```bash
npm run dev
```
Visit `http://localhost:5173`.

To test the **full site including the working contact form**, use the Vercel CLI, which runs the frontend and the serverless function together, exactly as it works in production:
```bash
npm install -g vercel
vercel dev
```

---

## Environment Variables

| Variable | Description | Where to get it |
|---|---|---|
| `RESEND_API_KEY` | Authenticates requests to Resend's email API | Sign up free at [resend.com](https://resend.com) → API Keys → Create API Key |
| `TO_EMAIL` | The inbox where contact form messages are delivered | Your own email address |

These must be set both in your local `.env` file (for local testing) and in your Vercel project's Environment Variables settings (for the live deployment).

---

## Deployment (Vercel)

1. Create a free account at [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New → Project** and import this repository.
3. Set **Root Directory** to `portfolio`.
4. Framework Preset: **Vite** (auto-detected). Build Command (`npm run build`) and Output Directory (`dist`) are also auto-detected — no changes needed.
5. Under **Environment Variables**, add:
   - `RESEND_API_KEY`
   - `TO_EMAIL`
6. Click **Deploy**. Vercel builds the React frontend and automatically detects `api/contact.js` as a serverless function, deploying both together.
7. Once deployment finishes, the entire site — including the working contact form — is live at the single URL Vercel provides (e.g. `https://your-portfolio.vercel.app`).
8. Any future `git push` to the main branch automatically triggers a new deployment.

> **Why Resend instead of Gmail SMTP?** Many free hosting platforms restrict or block raw SMTP connections (used by traditional email libraries like Nodemailer) as an anti-spam measure. Resend sends email over standard HTTPS instead, which works reliably in serverless environments with no special configuration or workarounds needed.

---

## How the Contact Form Works

1. A visitor fills in Name, Email, Subject, and Message on the site and clicks **Send message**.
2. The form data is sent via a `fetch()` request to `/api/contact`.
3. The serverless function (`api/contact.js`) validates the input (checks for a valid name, email format, subject, and message length).
4. If valid, it calls the Resend API with the message content, setting the visitor's email as the `reply-to` address.
5. Resend delivers the email to the address set in `TO_EMAIL`.
6. The frontend shows a success or error message to the visitor based on the API's response.

Basic validation is handled both in the browser (`required` fields) and again on the server side, so the API can't be bypassed by directly sending malformed requests.

---

## Future Improvements

- Add a project detail/case-study view for each project
- Add light/dark theme toggle
- Add a downloadable resume/PDF link
- Add basic analytics to track visitor engagement

---

## Contact

**Nidhi U Kulal**
Email: nidhiuk2006@gmail.com
LinkedIn: [linkedin.com/in/nidhi-u-kulal-891186330](https://www.linkedin.com/in/nidhi-u-kulal-891186330)
GitHub: [@Nidhikulal](https://github.com/Nidhikulal)
