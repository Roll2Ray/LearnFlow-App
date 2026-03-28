# LearnFlow — Learning Dashboard Application

![LearnFlow](https://img.shields.io/badge/LearnFlow-v1.0-5B4EFF?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyLjUiPjxwYXRoIGQ9Ik0xMiAyTDIgN2wxMCA1IDEwLTUtMTAtNXpNMiAxN2wxMCA1IDEwLTVNMiAxMmwxMCA1IDEwLTUiLz48L3N2Zz4=)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

> **LearnFlow** is a modern, fully responsive learning dashboard web application built with vanilla HTML, Tailwind CSS, and JavaScript. It features complete JWT-based authentication, a dynamic course catalogue powered by the Fake Store API, and a clean, production-grade UI inspired by top SaaS design systems.

---

## 🔗 Live Demo & Repository

| Resource | Link |
|---|---|
| 🌐 Live Application | [learn-flow-app.vercel.app](https://learn-flow-app.vercel.app) |
| 📁 GitHub Repository | [https://github.com/Roll2Ray/LearnFlow-App](https://github.com/Roll2Ray/LearnFlow-App) |

---

## 📸 Screenshots

| Landing Page | Dashboard | Course Detail |
|---|---|---|
| ![Landing](./assets/screenshots/landing.png) | ![Dashboard](./assets/screenshots/dashboard.png) | ![Course](./assets/screenshots/course.png) |

---

## ✨ Features

### Authentication
- **Sign Up** — Full name, email, and password registration with real-time password strength indicator and confirm-password validation
- **Login** — JWT-based login with "Remember Me" and password visibility toggle
- **Forgot Password** — Email-based reset link flow with a success confirmation panel
- **Auth Guard** — All dashboard routes are protected; unauthenticated users are redirected to login
- **Persistent Sessions** — Token and user data stored in `localStorage`; session persists across tabs

### Landing Page
- Sticky glassmorphism navbar with mobile hamburger menu
- Animated hero section with floating badge cards and a UI mockup illustration
- Social proof stats bar (learners, courses, ratings)
- Scrolling marquee partner/company ticker
- Feature cards with gradient borders
- Testimonials section
- Full-width CTA banner
- Rich footer with social icons, newsletter input, and quick links

### Dashboard (Protected)
- Fixed sidebar navigation with user profile, nav links, and logout
- Sticky top navigation bar with search, notifications, and avatar dropdown
- Welcome banner with personalised greeting and course count
- Stats row (Total Courses, Average Rating, Enrolled, Streak)
- Dynamic course grid fetched from the Fake Store API
- Category filter pills to filter courses by type
- Live search filtering without additional API calls
- Skeleton loading state while data is being fetched
- Fully responsive: collapses to a slide-in drawer on mobile

### Course Detail Page
- Single course fetched by ID from the URL query parameter (`?id=`)
- Full product image, title, description, category tag, star rating, and review count
- Price display and Enroll CTA button
- Consistent sidebar and topbar layout matching the dashboard

---

## 🗂️ Project Structure

```
learnflow/
│
├── index.html              # Public landing page
├── login.html              # Login page
├── signup.html             # Sign up page
├── forgot-password.html    # Forgot password page
├── dashboard.html          # Protected dashboard (requires auth)
├── course-detail.html      # Course detail page (requires auth)
│
├── css/
│   └── styles.css          # Global shared styles, animations, utilities
│
└── js/
    └── main.js             # All application logic (auth, API, UI helpers)
```

---

## 🔌 API Integration

### Authentication API
**Base URL:** `https://simple-crud-backend-6o49.onrender.com`

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/register` | `POST` | Create a new user account |
| `/api/auth/login` | `POST` | Authenticate and receive a JWT token |
| `/api/auth/forgot-password` | `POST` | Request a password reset email |

📖 Full docs: [simple-crud-backend-6o49.onrender.com/docs](https://simple-crud-backend-6o49.onrender.com/docs)

### Products / Courses API
**Base URL:** `https://fakestoreapi.com`

| Endpoint | Method | Description |
|---|---|---|
| `/products` | `GET` | Fetch all courses for the dashboard grid |
| `/products/:id` | `GET` | Fetch a single course for the detail page |
| `/products/categories` | `GET` | Fetch all categories for filter pills |
| `/products/category/:name` | `GET` | Fetch courses filtered by category |

📖 Full docs: [fakestoreapi.com/docs](https://fakestoreapi.com/docs)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure |
| **Tailwind CSS (CDN)** | Utility-first responsive styling |
| **Vanilla JavaScript (ES6+)** | Auth logic, API calls, DOM manipulation |
| **Fetch API** | All HTTP requests (no third-party libraries) |
| **localStorage** | JWT token and user session persistence |
| **Google Fonts** | Clash Display (headings) + Cabinet Grotesk (body) |

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or package managers required

### Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/roll2ray/learnflow-app.git
   cd learnflow
   ```

2. **Open in browser**

   Simply open `index.html` in your browser — no local server needed for static browsing.

   For best results, use a local development server:
   ```bash
   # Using VS Code Live Server extension, or:
   npx serve .
   # Then visit http://localhost:3000
   ```

3. **Test authentication**

   Register a new account via the Sign Up page, then log in. You will be redirected to the dashboard automatically.

---

## 📦 Deployment

This project is deployed on **Vercel** with zero configuration.

### Deploy to Vercel

1. Push your code to a GitHub repository
2. Visit [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects the static site — click **Deploy**
4. Your live URL is ready instantly

### Deploy to Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com) → **New site from Git**
3. Select your repository and click **Deploy site**

> ℹ️ No build command or output directory configuration is needed — all files are at the root level.

---

## 🔐 Authentication Flow

```
User visits dashboard.html
        │
        ▼
  Token in localStorage?
        │
   NO ──┼──► Redirect to login.html
        │
  YES ──┼──► Load dashboard, populate UI with user data
        │
        ▼
  User clicks Logout
        │
        ▼
  Clear localStorage → Redirect to login.html
```

---

## 📱 Responsive Design

| Breakpoint | Layout |
|---|---|
| Mobile (< 768px) | Single column, slide-in sidebar drawer, stacked stats |
| Tablet (768px–1024px) | 2-column course grid, collapsible sidebar |
| Desktop (> 1024px) | Fixed sidebar, 3–4 column course grid, full topbar |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Accent | `#5B4EFF` |
| Ink (text) | `#0D0D1A` |
| Surface (bg) | `#F7F7FB` |
| Muted (secondary text) | `#6B7280` |
| Emerald (success) | `#10B981` |
| Rose (error/danger) | `#F43F5E` |
| Heading Font | Clash Display |
| Body Font | Cabinet Grotesk |

---

## 🧩 Key Implementation Details

- **Auth guard** is enforced on every protected page via `requireAuth()` in `main.js`, which checks for a token in `localStorage` before the page renders
- **Skeleton loaders** are injected into the course grid while the API request is in flight, ensuring a polished loading experience
- **Category filtering** fetches from the Fake Store API's category endpoint and re-renders the grid without a page reload
- **Client-side search** filters already-loaded course cards in real time, reducing unnecessary API calls
- **Password strength meter** on signup evaluates length, case, numbers, and special characters in real time

---

## 📋 Project Requirements Checklist

| Requirement | Status |
|---|---|
| Landing page with Hero, Features, About, Footer | ✅ |
| Login page with all required fields | ✅ |
| Sign Up page with all required fields | ✅ |
| Forgot Password page with success message | ✅ |
| Dashboard with sidebar + topbar + course grid | ✅ |
| Course Detail page (single product by ID) | ✅ |
| Authentication API integration | ✅ |
| Fake Store API integration | ✅ |
| Responsive design (mobile + desktop) | ✅ |
| Clean, modern UI | ✅ |
| Deployed online | ✅ |

---

## 👤 Author

**Daniel Aruoture Oboh**

| Platform | Link |
|---|---|
| GitHub | [@danieloboh](https://github.com/roturay22) |
| LinkedIn | [linkedin.com/in/danieloboh](https://linkedin.com/in/danieloboh) |
| Twitter/X | [@danieloboh](https://twitter.com/roturay22) |
| Portfolio | [danieloboh.dev](https://danieloboh.dev) |

---

## 📄 License

This project was built as part of a frontend development programme assessment. All rights reserved © 2026 Daniel Aruoture Oboh.

---

<div align="center">
  <strong>Built with ❤️ by Daniel Aruoture Oboh</strong><br/>
  <em>Learn. Build. Grow. Repeat.</em>
</div>