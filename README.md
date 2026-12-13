# I Square Spaces

**Designing Spaces. Defining Lives.**

A modern, responsive website developed for **I Square Spaces**, an interior design and training studio. The website showcases the studio's services, project portfolio, training programmes, and provides a dedicated system for customers to request site visits.

The project focuses on delivering a polished digital presence with practical business functionality while keeping infrastructure requirements and recurring operational costs to a minimum.

---

## Overview

I Square Spaces is a business website designed to help customers explore interior design services, discover completed projects, learn about training programmes, and connect with the design team.

Beyond the frontend experience, the application includes a custom Node.js backend that processes site visit requests and delivers booking notifications through email.

### Key Features

- **Business Website:** Dedicated pages for the studio, its services, and its offerings.
- **Project Portfolio:** Browse interior design projects with category-based filtering.
- **Project Details:** Individual pages for showcasing project information.
- **Training Section:** Information about interior design training programmes and curriculum.
- **Site Visit Booking:** A detailed appointment request form.
- **Email Notifications:** Automated booking notifications through Gmail SMTP.
- **Responsive Design:** Layouts optimised for desktop, tablet, and mobile devices.
- **Form Validation:** Client-side and server-side validation with input sanitisation.
- **Spam Protection:** Honeypot detection, rate limiting, and duplicate submission protection.

---

## Technology Stack

### Frontend

| Technology     | Purpose                              |
| -------------- | ------------------------------------ |
| React 19       | Component-based UI development       |
| Vite 8         | Development server and build tooling |
| React Router 7 | Client-side routing                  |
| Tailwind CSS 3 | Utility-first styling                |
| Lucide React   | Icon library                         |

### Backend

| Technology         | Purpose                             |
| ------------------ | ----------------------------------- |
| Node.js            | Backend runtime                     |
| Native HTTP Module | HTTP server and API handling        |
| Nodemailer         | Email delivery                      |
| Gmail SMTP         | Booking notification delivery       |
| Node.js Crypto     | Secure random booking ID generation |

### Development & Testing

| Technology          | Purpose                 |
| ------------------- | ----------------------- |
| Oxlint              | Code linting            |
| Node.js Test Runner | Automated backend tests |

---

## Application Structure

```text
ISquareInteriors/
│
├── api/
│   ├── health.js
│   └── site-visit.js
│
├── public/
│   ├── images/
│   │   ├── bedroom/
│   │   ├── kitchen/
│   │   └── living-room/
│   ├── logo.png
│   ├── robots.txt
│   └── sitemap.xml
│
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageHero.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── SiteVisitForm.jsx
│   │   └── SocialIcon.jsx
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ServicesPage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ProjectDetailPage.jsx
│   │   ├── TrainingPage.jsx
│   │   ├── SiteVisitPage.jsx
│   │   ├── ContactPage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── data/
│   │   ├── config.js
│   │   ├── images.js
│   │   └── siteVisitOptions.js
│   │
│   ├── hooks/
│   │   └── useScrollReveal.js
│   │
│   ├── utils/
│   │   └── siteVisitValidation.js
│   │
│   ├── layouts/
│   │   └── RootLayout.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── server/
│   ├── routes/
│   │   └── siteVisit.js
│   │
│   ├── utils/
│   │   ├── env.js
│   │   ├── mailer.js
│   │   ├── emailTemplate.js
│   │   ├── rateLimit.js
│   │   └── duplicateGuard.js
│   │
│   ├── tests/
│   │   └── siteVisit.test.js
│   │
│   └── index.js
│
├── index.html
├── vercel.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## Site Visit Booking System

One of the main functional components of the application is its custom site visit request system.

Customers can submit their contact information, property details, interior requirements, estimated budget, and preferred appointment schedule.

### Booking Workflow

```text
Customer
   |
   v
Site Visit Form
   |
   v
Client-side Validation
   |
   v
POST /api/site-visit
   |
   v
Node.js API
   |
   v
Server-side Validation
   |
   v
Spam & Duplicate Protection
   |
   v
Generate Booking Reference
   |
   v
Nodemailer + Gmail SMTP
   |
   v
Administrator Email Notification
   |
   v
Booking Request Response
```

### Booking Reference

Each successfully submitted request receives a unique reference ID.

Format:

```text
ISQ-YYYYMMDD-XXXXXX
```

Example:

```text
ISQ-20261210-A3F91C
```

### API Endpoints

| Method | Endpoint          | Description                              |
| ------ | ----------------- | ---------------------------------------- |
| GET    | `/api/health`     | API health and mail configuration status |
| POST   | `/api/site-visit` | Submit a site visit request              |

### Validation & Protection

The booking system incorporates:

- Full-name and contact information validation.
- Indian mobile number validation.
- Indian pincode validation.
- Email format validation.
- Appointment date and time validation.
- Input sanitisation.
- Request payload size restrictions.
- Honeypot-based spam detection.
- IP-based rate limiting.
- Duplicate submission prevention.

Validation logic is shared between the frontend and backend to maintain consistent form behaviour.

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Arshath-AD/ISquareInteriors.git
```

### 2. Navigate to the Project

```bash
cd ISquareInteriors
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```env
# Server Configuration
PORT=5000

# Gmail SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your-gmail@gmail.com
SMTP_PASSWORD=your-gmail-app-password

# Booking Notification Recipient
ADMIN_EMAIL=your-receiving-email@gmail.com

# Security Configuration
ALLOWED_ORIGIN=http://localhost:5173
TRUST_PROXY=false

# Public Frontend Configuration (VITE_* variables are inlined into browser bundles — never put secrets here)
VITE_PRIMARY_PHONE=
VITE_SECONDARY_PHONE=
VITE_TRAINING_FORM_URL=https://forms.gle/jysxr29q4xmNGHkc9
```

**Important:**

- Use a Gmail App Password for SMTP authentication rather than your regular Gmail password.
- Keep `.env` private and never commit SMTP credentials or other secrets to GitHub.
- Any variable prefixed with `VITE_` (such as `VITE_PRIMARY_PHONE`, `VITE_SECONDARY_PHONE`, and `VITE_TRAINING_FORM_URL`) is embedded into the public browser JavaScript bundle during `vite build` and is readable by visitors — never place API keys, passwords, or private secrets in `VITE_` variables.
- Configure the correct allowed origin when deploying the application.

### 5. Run the Development Server

```bash
npm run dev
```

The Vite development server also provides the site visit API through custom middleware, so a separate backend process is not normally required during local development.

Open:

```text
http://localhost:5173
```

### 6. Production Build

```bash
npm run build
```

This generates the optimised frontend application inside the `dist/` directory.

### 7. Start the Production Server

```bash
npm start
```

The native Node.js server handles API requests and serves the production frontend from the generated `dist/` directory.

---

## Available Scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start Vite development server with API middleware |
| `npm run build`   | Generate production frontend build                |
| `npm start`       | Start the Node.js production server               |
| `npm run server`  | Start the standalone Node.js server               |
| `npm run preview` | Preview the Vite production build                 |
| `npm run lint`    | Run Oxlint                                        |
| `npm test`        | Execute backend automated tests                   |

---

## Design Approach

The website follows a clean, contemporary visual language inspired by premium interior design studios.

### Visual Identity

- **Obsidian:** Strong, sophisticated backgrounds.
- **Amber:** Accent colour for highlights and interactive elements.
- **Alabaster:** Soft neutral backgrounds.
- **Plus Jakarta Sans:** Modern typography.

### User Experience

- Responsive navigation.
- Scroll-based visual transitions.
- Reusable UI components.
- Clear service and project navigation.
- Dedicated conversion sections.
- Accessible form feedback and validation states.

---

## Architecture & Cost Considerations

An important consideration during development was keeping the application practical to operate without introducing unnecessary recurring infrastructure costs.

The implementation therefore uses:

- React and Vite for the frontend.
- Native Node.js HTTP functionality for the backend.
- Gmail SMTP for booking email notifications.
- Environment-based configuration for sensitive credentials.
- Lightweight in-memory mechanisms for rate limiting and duplicate protection.

No external database or paid backend service is required by the current implementation.

### Current Limitations

The application is designed primarily as a business website and enquiry management system.

The current implementation does not include:

- Persistent database storage for booking requests.
- An administrator dashboard.
- Customer authentication.
- Appointment management functionality.
- Centralised booking history.

Booking requests are delivered directly through email rather than stored in a database.

Rate-limiting and duplicate-protection state is maintained in process memory as a **best-effort safeguard**: it blocks rapid double-clicks and burst retries within a running instance, **but resets on server restarts/cold starts and is not shared globally across parallel serverless instances on Vercel**.

For local standalone servers (`npm start`), set `TRUST_PROXY=true` only when behind a trusted reverse proxy. On Vercel (`VERCEL=1`), proxy headers are trusted automatically unless `TRUST_PROXY=false` is explicitly set.

These are deliberate cost-free scope choices for the initial deployment and potential areas for future enhancement.

---

## Vercel Deployment

The project is pre-configured for **Vercel** via [`vercel.json`](vercel.json) and serverless API handlers in [`api/`](api/):

- Static Vite build output (`dist/`) with SPA fallback rewrites excluding `/api/*` so all client routes reload cleanly without 404 errors.
- Node.js serverless endpoints at [`api/health.js`](api/health.js) and [`api/site-visit.js`](api/site-visit.js) sharing validation, email templating, and Nodemailer delivery with [`server/`](server/).
- Configure server-only secrets (`SMTP_HOST`, `SMTP_PORT`, `SMTP_EMAIL`, `SMTP_PASSWORD`, `ADMIN_EMAIL`, `ALLOWED_ORIGIN`) and public frontend variables (`VITE_PRIMARY_PHONE`, `VITE_SECONDARY_PHONE`, `VITE_TRAINING_FORM_URL`) inside **Vercel Project Settings -> Environment Variables**. Variables prefixed with `VITE_` are compiled into client-side assets and exposed in the browser, so they must never contain private credentials.

---

## Future Improvements

Potential enhancements include:

- Database integration for persistent booking records.
- Administrator dashboard for managing enquiries.
- Appointment status management.
- WhatsApp notification integration.
- Improved SEO and structured metadata.
- Analytics and website performance monitoring.
- Automated frontend testing.

---

## Project Development

**Designed and developed by [@Arshath-AD](https://github.com/Arshath-AD).**

This project was independently developed as a website solution for I Square Spaces, covering the frontend experience, backend API implementation, site visit booking workflow, email integration, and application architecture.

The development focused on delivering a functional, maintainable, and cost-conscious solution tailored to the business requirements.

GitHub: [@Arshath-AD](https://github.com/Arshath-AD)

---

## Credits & Acknowledgements

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/)
- [Nodemailer](https://nodemailer.com/)

---

**I Square Spaces**
*Designing Spaces. Defining Lives.*
