# Notes Keeper

A clean, responsive full-stack **MERN** note-taking app to capture ideas, color-code notes, organize with tags, pin priorities, and archive what you're done with.

**Live Demo:** [notes-keeper-gold.vercel.app](https://notes-keeper-gold.vercel.app)  
**Repo:** [github.com/DipakGupta2006/Notes-Keeper](https://github.com/DipakGupta2006/Notes-Keeper)

---

## Key Features

- **Secure Auth:** Register, login, logout, and auto session restore using JWT Access Tokens + `httpOnly` Refresh Token cookies (`bcryptjs` hashed passwords).
- **Rich Note Management:** Create, edit, view, copy to clipboard, pin/unpin, archive/restore, and permanently delete notes with a custom confirmation modal.
- **Colors & Tags:** 15 preset pastel colors and 15 built-in tags with clickable chips, visual color picker, and live card preview.
- **Search, Filter & Sort:** Works on both active and archived notes (search by title, filter by tag, sort 5 ways).
- **Modern UX:** Mobile-responsive Tailwind CSS UI, toast notifications, lazy-loaded routes, page transition animations, and a branded loading screen.

---

## Screenshots

### 1. Landing Page (`/`)
![Notes Keeper Landing Page](screenshots/01-landing.png)  
Hero section with quick navigation and an **interactive preview board** where visitors can filter sample notes by tag and pin/unpin them.

<details>
<summary>View full Landing Page (Features, 15-Color Palette, How It Works & Footer)</summary>

<br />

![Notes Keeper Full Landing Page](screenshots/01b-landing-full.png)  
Full landing page featuring the feature cards, interactive 15-color swatch preview, 3-step workflow, CTA banner, and footer.

</details>

### 2. Login Page (`/login`)
![Login Page](screenshots/02-login.png)  
Responsive split-screen sign-in form with password visibility toggle, inline error alerts, and link to register.

### 3. Register Page (`/register`)
![Register Page](screenshots/03-register.png)  
Account creation form with password-mismatch feedback, status alerts, and automatic redirect to Login on success.

### 4. Dashboard (`/dashboard`)
![Dashboard](screenshots/04-dashboard.png)  
Overview hub showing clickable counts for *Active*, *Pinned*, and *Archived* notes plus your 5 most recently updated notes.

### 5. Active Notes Board (`/list`)
![Active Notes Board](screenshots/05-notes-list.png)  
All active notes grouped into **Pinned** and **Others**, with search, tag filter, sort controls, and one-click card actions (`Pin`, `View`, `Edit`, `Archive`, `Delete`).

### 6. Create Note (`/create`)
![Create Note](screenshots/06-create-note.png)  
Note composer with live character count, clickable tag chips, 15-color swatch picker, and a real-time **Live Preview** card.

### 7. Note Detail View (`/detail/:id`)
![Note Detail View](screenshots/07-note-detail.png)  
Full color-coded reading view with status/color badges, timestamps, and quick **Copy**, **Pin**, **Archive**, **Edit**, and **Delete** buttons.

### 8. Edit Note (`/edit/:id`)
![Edit Note](screenshots/08-edit-note.png)  
Update title, content, tags, color, and **Pinned / Archived** status toggles with instant side-by-side preview and save notifications.

### 9. Archived Notes (`/archive`)
![Archived Notes](screenshots/09-archive.png)  
Separate storage for archived notes with its own search, tag filter, sort toolbar, and one-click restore or delete.

### 10. Profile Page (`/profile`)
![Profile Page](screenshots/10-profile.png)  
Shows user avatar, username, email, account join date, total notes created, and quick navigation shortcuts.

### 11. Mobile Responsive View
<p align="center">
  <img src="screenshots/11-mobile-notes.png" alt="Mobile Responsive Notes View" width="300" />
</p>

Clean single-column mobile layout with a compact header, quick `+` button, collapsible drawer menu, and touch-friendly controls.

---

## Project Structure

```text
Notes Keeper/
├── client/                              # React + Vite frontend
│   ├── public/
│   │   └── favicon.svg                  # Notes Keeper browser tab icon
│   ├── index.html                       # HTML entry point, title & Google Fonts
│   ├── vercel.json                      # SPA rewrite rule for Vercel routing
│   ├── vite.config.js                   # Vite & Tailwind CSS v4 plugin config
│   └── src/
│       ├── api/
│       │   └── axiosInstance.js         # Axios client with API base URL & credentials
│       ├── components/
│       │   ├── AppNavbar.jsx            # Sticky navbar for logged-in pages (desktop + mobile)
│       │   ├── PublicNavbar.jsx         # Sticky navbar for public pages
│       │   ├── NoteCard.jsx             # Reusable color-coded note card with quick actions
│       │   ├── ConfirmModal.jsx         # Custom modal for delete confirmation
│       │   ├── LoadingScreen.jsx        # Branded full-screen loader for auth & lazy pages
│       │   └── RouteProgressBar.jsx     # Top progress bar animation on route change
│       ├── constants/
│       │   └── notes.js                 # Shared 15 tags, 15 colors & sort options
│       ├── context/
│       │   ├── AuthContext.jsx          # User auth state & auto session restore
│       │   └── ToastContext.jsx         # Global toast notifications (create/update/delete)
│       ├── pages/
│       │   ├── public/
│       │   │   ├── Landing.jsx          # Hero, interactive preview, features & color palette
│       │   │   ├── Login.jsx            # User sign-in page
│       │   │   └── Register.jsx         # New account registration page
│       │   └── user/
│       │       ├── Dashboard.jsx        # Note stats & 5 most recently updated notes
│       │       ├── List.jsx             # Active notes board (search, filter, sort, pin)
│       │       ├── Create.jsx           # Create note form with live preview card
│       │       ├── Edit.jsx             # Edit note form with pin/archive toggles & preview
│       │       ├── Detail.jsx           # Full note view with copy, pin, archive & delete
│       │       ├── Archive.jsx          # Archived notes board with restore & delete
│       │       └── Profile.jsx          # User profile, join date & total notes count
│       ├── App.jsx                      # Route definitions, lazy loading & page animations
│       ├── index.css                    # Tailwind CSS import, theme tokens & animations
│       └── main.jsx                     # React root render with Router, Auth & Toast providers
│
├── server/                              # Node.js + Express backend
│   ├── server.js                        # Connects MongoDB & starts server (PORT env or 3000)
│   └── src/
│       ├── app.js                       # Express setup, CORS (CLIENT_URL), cookies & API routes
│       ├── config/
│       │   ├── config.js                # Loads & validates required .env variables
│       │   └── db.js                    # MongoDB connection via Mongoose
│       ├── controllers/
│       │   ├── auth.controller.js       # Register, login, refresh token, logout & getMe logic
│       │   └── note.controller.js       # Dashboard, CRUD, pin, archive, search, filter & sort
│       ├── middlewares/
│       │   └── auth.middleware.js       # Verifies Bearer JWT token & attaches req.user
│       ├── models/
│       │   ├── user.models.js           # Mongoose schema for users
│       │   └── note.models.js           # Mongoose schema for notes (tags, colors, flags)
│       ├── routes/
│       │   ├── auth.routes.js           # /api/auth route endpoints
│       │   └── note.routes.js           # /api/note route endpoints
│       └── utils/
│           └── token.js                 # Generates JWT access & refresh tokens
│
├── screenshots/                         # App screenshots displayed in README
└── README.md                            # Project documentation
```

---

## Tech Stack

| Layer | Technologies Used |
| --- | --- |
| **Frontend** | React 19, Vite 8, React Router DOM v7, Tailwind CSS v4 (`@tailwindcss/vite`), Axios, Lucide React |
| **Fonts & UI** | Google Fonts (`Plus Jakarta Sans` & `Inter`), responsive custom CSS animations |
| **Backend** | Node.js (ES Modules), Express 5, MongoDB, Mongoose 9 |
| **Auth & Security** | JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cookie-parser` (`httpOnly` cookies), `cors` |
| **Config & Tooling** | `dotenv`, ESLint 10 (`react-hooks`, `react-refresh`), `nodemon` (dev script) |
| **Database & Hosting** | MongoDB Atlas (database), Render (backend API), Vercel (frontend SPA), Git & GitHub |

---

## API Overview

Base URL: `http://localhost:3000/api` (protected routes use `Authorization: Bearer <accessToken>`)

| Group | Endpoints |
| --- | --- |
| **Auth** | `POST /auth/register` · `POST /auth/login` · `POST /auth/refresh` · `POST /auth/logout` · `GET /auth/me` |
| **Notes** | `GET /note` (dashboard) · `GET /note/list` · `POST /note/create` · `GET /note/list/:id` · `PUT /note/update/:id` · `DELETE /note/delete/:id` |
| **Actions** | `PATCH /note/pin/:id` · `PATCH /note/archive/:id` · `GET /note/archived` |
| **Query** | `GET /note/search` · `GET /note/tag` · `GET /note/sort` *(plus `/note/archived/*` equivalents)* |

---

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/DipakGupta2006/Notes-Keeper.git
cd Notes-Keeper
```

### 2. Backend (`server/`)
```bash
cd server
npm install
```

Create `server/.env`:
```env
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=7d
```

Start server (runs on `http://localhost:3000`):
```bash
npm run dev
```

### 3. Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
App runs on `http://localhost:5173`.

---

## Author

**Dipak Gupta** — [@DipakGupta2006](https://github.com/DipakGupta2006)
