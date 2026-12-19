# Notes Keeper

A clean, modern, full-stack **MERN** note-taking application designed to help you capture thoughts, organize ideas with colors and tags, pin priorities, and keep your workspace clutter-free.

**Repository:** [github.com/DipakGupta2006/Notes-Keeper](https://github.com/DipakGupta2006/Notes-Keeper)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Frontend Routes](#frontend-routes)
- [API Endpoints](#api-endpoints)
- [Data Models](#data-models)
- [Tags & Color Palette](#tags--color-palette)
- [Getting Started (Local Setup)](#getting-started-local-setup)
- [Screenshots](#screenshots)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Overview

**Notes Keeper** gives every user a private, responsive workspace to create, edit, search, filter, sort, pin, and archive notes. It pairs a calm, stationery-inspired **React + Tailwind CSS** frontend with a secure **Node.js + Express + MongoDB** backend using JWT access tokens and `httpOnly` refresh token cookies.

---

## Features

### Authentication & Security
- User **registration** with username, email, password, and confirm-password validation.
- Secure **login** using `bcryptjs` password hashing.
- **JWT authentication** with short-lived Access Tokens and **Refresh Token rotation** stored in `httpOnly` cookies.
- Automatic session restoration on page refresh via `/api/auth/refresh` and `/api/auth/me`.
- Protected routes & API middleware ensuring users can only access and manage their own notes.
- Clean **logout** flow that clears the refresh token from both MongoDB and cookies.

### Notes Management
- **Create & Edit Notes** with a live card preview, character counter, clickable tag chips, and a visual 15-color swatch picker.
- **Dedicated Detail View** showing full content, status badges, color label, timestamps, and a one-click **Copy to Clipboard** button.
- **Pin & Unpin** notes to keep top priorities anchored in a dedicated *Pinned* section.
- **Archive & Restore** completed notes without losing them.
- **Permanent Delete** guarded by a custom confirmation modal (with Escape key support).
- **Search, Tag Filter & Sorting** available for both **active** and **archived** notes:
  - Search by title (case-insensitive)
  - Filter by any of the 15 built-in tags
  - Sort by: `Newest first`, `Oldest first`, `Recently updated`, `Title A–Z`, `Pinned first`

### User Experience & UI
- Modern, **responsive & mobile-friendly** layout built with Tailwind CSS v4.
- Interactive **Landing Page** featuring a live sample note board (tag filtering + pinning) and an interactive 15-color swatch preview.
- **Dashboard** displaying active, pinned, and archived note counts plus your 5 most recently updated notes.
- **Profile Page** showing account info, join date, total notes created, and quick navigation shortcuts.
- **Toast Notifications** for note creation, updates, deletion, pinning, archiving, clipboard copy, sign-out, and error feedback.
- Loading skeletons and helpful empty states across all views.

---

## Tech Stack

### Frontend (`/client`)
| Technology | Purpose |
| --- | --- |
| **React 19** | UI library |
| **Vite 8** | Fast dev server & production bundler |
| **React Router DOM v7** | Client-side routing |
| **Tailwind CSS v4** (`@tailwindcss/vite`) | Responsive styling & design system |
| **Axios** | HTTP client configured with `withCredentials: true` |
| **Lucide React** | Clean vector icons |

### Backend (`/server`)
| Technology | Purpose |
| --- | --- |
| **Node.js** (ES Modules) | Runtime environment |
| **Express 5** | REST API framework |
| **MongoDB & Mongoose 9** | Database & ODM |
| **JSON Web Token (`jsonwebtoken`)** | Access & refresh token auth |
| **bcryptjs** | Password hashing |
| **cookie-parser** | Parsing `httpOnly` refresh token cookies |
| **cors** | Cross-origin requests with credentials |
| **dotenv** | Environment variable management |

---

## Project Structure

```text
Notes Keeper/
├── client/                         # React + Vite frontend
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── api/
│       │   └── axiosInstance.js    # Axios baseURL & credentials config
│       ├── components/
│       │   ├── AppNavbar.jsx       # Authenticated responsive navbar
│       │   ├── PublicNavbar.jsx    # Public responsive navbar
│       │   ├── NoteCard.jsx        # Reusable color-coded note card
│       │   └── ConfirmModal.jsx    # Custom delete confirmation modal
│       ├── constants/
│       │   └── notes.js            # Shared tags, colors & sort options
│       ├── context/
│       │   ├── AuthContext.jsx     # Auth state & auto session restore
│       │   └── ToastContext.jsx    # Global toast notification system
│       ├── pages/
│       │   ├── public/
│       │   │   ├── Landing.jsx     # Marketing & interactive preview page
│       │   │   ├── Login.jsx       # Sign-in page
│       │   │   └── Register.jsx    # Registration page
│       │   └── user/
│       │       ├── Dashboard.jsx   # Stats & recent notes overview
│       │       ├── List.jsx        # Active notes board (search/filter/sort)
│       │       ├── Create.jsx      # Create note form with live preview
│       │       ├── Edit.jsx        # Edit note form with status toggles
│       │       ├── Detail.jsx      # Full note reader & quick actions
│       │       ├── Archive.jsx     # Archived notes board
│       │       └── Profile.jsx     # User profile & account stats
│       ├── App.jsx                 # App routes
│       ├── index.css               # Tailwind import & theme tokens
│       └── main.jsx                # Root render & providers
│
├── server/                         # Node.js + Express backend
│   ├── server.js                   # DB connect & server startup (port 3000)
│   ├── package.json
│   └── src/
│       ├── app.js                  # Express app, CORS, middleware & routes
│       ├── config/
│       │   ├── config.js           # Env validation & config export
│       │   └── db.js               # MongoDB connection
│       ├── controllers/
│       │   ├── auth.controller.js  # Register, login, refresh, logout, getMe
│       │   └── note.controller.js  # Dashboard, CRUD, pin, archive, query ops
│       ├── middlewares/
│       │   └── auth.middleware.js  # Bearer token protection middleware
│       ├── models/
│       │   ├── user.models.js      # Mongoose User schema
│       │   └── note.models.js      # Mongoose Note schema
│       ├── routes/
│       │   ├── auth.routes.js      # /api/auth routes
│       │   └── note.routes.js      # /api/note routes
│       └── utils/
│           └── token.js            # JWT token generator helpers
│
└── README.md
```

---

## Frontend Routes

| Route | Page | Access | Description |
| --- | --- | --- | --- |
| `/` | Landing | Public | Hero, interactive note preview, features, color palette, how it works |
| `/login` | Login | Public | User sign-in form |
| `/register` | Register | Public | New account creation form |
| `/dashboard` | Dashboard | Protected | Active, pinned & archived counts + 5 recent notes |
| `/list` | Notes List | Protected | Active notes with search, tag filter, sort & pinned grouping |
| `/create` | Create Note | Protected | Create a new note with live preview |
| `/detail/:id` | Note Detail | Protected | Read full note, copy, pin, archive, edit, or delete |
| `/edit/:id` | Edit Note | Protected | Update title, content, tags, color, pin & archive status |
| `/archive` | Archive | Protected | Archived notes with search, tag filter, sort & restore |
| `/profile` | Profile | Protected | User details, join date & total notes created |

---

## API Endpoints

Base URL: `http://localhost:3000/api`

Protected routes require the header:
```http
Authorization: Bearer <accessToken>
```

### Auth Routes (`/api/auth`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user (`username`, `email`, `password`, `confirmPassword`) |
| `POST` | `/api/auth/login` | Public | Authenticate user, return `accessToken` & set `refreshToken` cookie |
| `POST` | `/api/auth/refresh` | Cookie | Rotate refresh token cookie and return a new `accessToken` |
| `POST` | `/api/auth/logout` | Public | Clear refresh token in DB and cookie |
| `GET` | `/api/auth/me` | Protected | Return current user profile and `stats.totalNotes` |

### Note Routes (`/api/note`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/note` | Protected | Get dashboard counts and 5 most recently updated active notes |
| `GET` | `/api/note/list` | Protected | Fetch all active (non-archived) notes |
| `POST` | `/api/note/create` | Protected | Create a note (`title`, `content`, `tags`, `color`) |
| `GET` | `/api/note/list/:id` | Protected | Fetch a single note by ID |
| `PUT` | `/api/note/update/:id` | Protected | Update a note (`title`, `content`, `tags`, `color`, `isPinned`, `isArchived`) |
| `DELETE` | `/api/note/delete/:id` | Protected | Permanently delete a note |
| `PATCH` | `/api/note/pin/:id` | Protected | Toggle `isPinned` status |
| `PATCH` | `/api/note/archive/:id` | Protected | Toggle `isArchived` status |
| `GET` | `/api/note/archived` | Protected | Fetch all archived notes |
| `GET` | `/api/note/search?searchTitle=...` | Protected | Search active notes by title |
| `GET` | `/api/note/tag?tag=...` | Protected | Filter active notes by tag |
| `GET` | `/api/note/sort?sortBy=...` | Protected | Sort active notes (`newest`, `oldest`, `recentlyUpdated`, `titleAZ`, `pinnedFirst`) |
| `GET` | `/api/note/archived/search?searchTitle=...` | Protected | Search archived notes by title |
| `GET` | `/api/note/archived/tag?tag=...` | Protected | Filter archived notes by tag |
| `GET` | `/api/note/archived/sort?sortBy=...` | Protected | Sort archived notes |

---

## Data Models

### User
- `username` — `String`, required, unique, trimmed
- `email` — `String`, required, unique, lowercase, trimmed
- `password` — `String`, required (hashed with `bcryptjs`)
- `refreshToken` — `String`, default `""`
- `timestamps` — `createdAt`, `updatedAt`

### Note
- `user` — `ObjectId` (ref: `user`), required
- `title` — `String`, required, trimmed
- `content` — `String`, required, trimmed
- `tags` — `[String]` (validated enum), default `['general']`
- `color` — `String` (uppercase hex enum), default `'#FFFFFF'`
- `isPinned` — `Boolean`, default `false`
- `isArchived` — `Boolean`, default `false`
- `timestamps` — `createdAt`, `updatedAt`

---

## Tags & Color Palette

**Built-in Tags (15):**  
`work`, `personal`, `study`, `ideas`, `todo`, `important`, `urgent`, `finance`, `health`, `fitness`, `shopping`, `travel`, `projects`, `meetings`, `general`

**Note Colors (15):**

| Name | Hex | Name | Hex | Name | Hex |
| --- | --- | --- | --- | --- | --- |
| White | `#FFFFFF` | Teal | `#A7FFEB` | Warm Sand | `#E6C9A8` |
| Coral Red | `#F28B82` | Sky Blue | `#CBF0F8` | Light Gray | `#E8EAED` |
| Warm Yellow | `#FBBC04` | Periwinkle Blue | `#AECBFA` | Peach | `#FFD180` |
| Soft Lemon | `#FFF475` | Lavender | `#D7AEFB` | Pastel Green | `#B9F6CA` |
| Mint Green | `#CCFF90` | Soft Pink | `#FDCFE8` | Salmon | `#FF8A80` |

---

## Getting Started (Local Setup)

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm**
- **MongoDB** (local instance or MongoDB Atlas URI)

### 1. Clone the repository
```bash
git clone https://github.com/DipakGupta2006/Notes-Keeper.git
cd Notes-Keeper
```

### 2. Setup & run the Backend (`/server`)
```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=7d
```

Start the backend server:
```bash
npm run dev
```
*(or `npm start` to run with `node server.js`)*

The API will run at `http://localhost:3000`.

### 3. Setup & run the Frontend (`/client`)
Open a second terminal:
```bash
cd client
npm install
npm run dev
```

The app will open at `http://localhost:5173`.

### Useful Scripts

**Client (`/client`)**
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint checks

**Server (`/server`)**
- `npm run dev` — Start server with `nodemon`
- `npm start` — Start server with `node server.js`

> **Note:** Make sure your backend CORS origin (`server/src/app.js`) matches your frontend URL (`http://localhost:5173` by default), and `client/src/api/axiosInstance.js` points to your backend URL (`http://localhost:3000/api` by default). For local HTTP testing with tools that restrict `Secure` cookies, ensure you test on `http://localhost` (modern browsers treat `localhost` as a secure context).

---

## Screenshots

Every page of **Notes Keeper** captured live using sample notes so you can explore the full experience at a glance.

### 1. Landing Page (`/`)
![Notes Keeper Landing Page](screenshots/01-landing.png)  
Introduces Notes Keeper with a clean sticky navigation bar, hero section, quick Sign In / Get Started actions, and an **interactive preview board** where visitors can filter sample notes by tag and toggle pins before creating an account.

<details>
<summary>View full Landing Page (Features, 15-Color Palette Preview, How It Works & Footer)</summary>

<br />

![Notes Keeper Full Landing Page](screenshots/01b-landing-full.png)  
Shows the complete landing experience including the 6-card features grid, an interactive 15-color swatch preview matching the backend palette, the 3-step *How it works* flow, call-to-action banner, and footer.

</details>

---

### 2. Login Page (`/login`)
![Login Page](screenshots/02-login.png)  
A responsive split-screen sign-in page with email and password inputs, a show/hide password toggle, loading feedback, inline error alerts, and a direct link to create a new account. Authenticates via JWT and sets an `httpOnly` refresh token cookie.

---

### 3. Register Page (`/register`)
![Register Page](screenshots/03-register.png)  
Clean account creation page highlighting core app features alongside fields for username, email, password, and confirm password — complete with password visibility toggles, inline mismatch feedback, status alerts, and automatic redirect to Login on success.

---

### 4. Dashboard (`/dashboard`)
![Dashboard](screenshots/04-dashboard.png)  
The user's home hub after signing in. Displays a personalized welcome header, **3 clickable stat cards** (*Active notes*, *Pinned notes*, and *Archived notes*), quick buttons to view all notes or create a new one, and the **5 most recently updated active notes**.

---

### 5. Active Notes Board (`/list`)
![Active Notes Board](screenshots/05-notes-list.png)  
Displays all non-archived notes cleanly grouped into **Pinned** and **Others** sections. Includes a toolbar to search by title, filter by any of the 15 tags, sort 5 ways (*Newest first*, *Oldest first*, *Recently updated*, *Title A–Z*, *Pinned first*), and reset filters. Each color-coded card supports one-click **Pin/Unpin**, **View**, **Edit**, **Archive**, and **Delete** (with a custom confirmation modal and toast notifications).

---

### 6. Create Note (`/create`)
![Create Note](screenshots/06-create-note.png)  
Two-column note composer with title, content (plus live character count), clickable **tag chips** across all 15 built-in tags (defaults to `general` if none selected), and a visual **15-color swatch picker**. The sticky **Live Preview** card updates in real time as you type and pick colors.

---

### 7. Note Detail View (`/detail/:id`)
![Note Detail View](screenshots/07-note-detail.png)  
Full-size distraction-free reading card styled with the note's chosen pastel color. Shows pinned/active/color badges, tags, and created/updated timestamps, along with quick action buttons to **Copy to clipboard**, **Pin/Unpin**, **Archive/Unarchive**, **Edit**, or **Delete permanently**.

---

### 8. Edit Note (`/edit/:id`)
![Edit Note](screenshots/08-edit-note.png)  
Pre-fills the selected note so you can update its title, content, tags, color, and **Pinned / Archived** status toggles while watching the changes reflect instantly in the side-by-side **Live Preview**. Shows a confirmation toast once saved.

---

### 9. Archived Notes (`/archive`)
![Archived Notes](screenshots/09-archive.png)  
Stores finished or older notes safely off your main board. Features its own search, tag filter, and sort toolbar, plus one-click **Restore (Unarchive)**, pin toggling, detail view, edit, and permanent deletion.

---

### 10. Profile Page (`/profile`)
![Profile Page](screenshots/10-profile.png)  
Displays the signed-in user's avatar initial, username, email, account protection badge, **Total notes created** (active + archived), **Member since** date, and quick shortcut cards to jump directly into creating a note, viewing active notes, or opening the archive.

---

### 11. Mobile Responsive View
<p align="center">
  <img src="screenshots/11-mobile-notes.png" alt="Mobile Responsive Notes View" width="320" />
</p>

Every screen adapts smoothly to phones and tablets — featuring a compact header with a quick `+` create button, a collapsible navigation drawer, stacked filter controls, touch-friendly action buttons, and clean single-column note cards.

---

## Future Improvements

- Automatic Axios response interceptor to silently refresh expired access tokens mid-session
- Combined search + tag filter + sort query endpoint on the backend
- Markdown formatting & rich-text editing inside notes
- Export notes as `.md` or `.txt`
- Optional light / dark theme toggle

---

## Author

**Dipak Gupta**  
GitHub: [@DipakGupta2006](https://github.com/DipakGupta2006)
