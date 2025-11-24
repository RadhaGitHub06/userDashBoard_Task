# PrimeTrade — Scalable Web App (Frontend end task)

> A step-by-step README to run this React (Vite) + Node.js (Express) + MongoDB project locally, with notes on styling, deployment, and scaling.

---

## Preview
<img width="1920" height="1080" alt="Screenshot (243)" src="https://github.com/user-attachments/assets/9a6916f3-d1df-4ce3-ba45-11b9b958f98a" />
<img width="1920" height="1080" alt="Screenshot (242)" src="https://github.com/user-attachments/assets/b1104913-573a-4300-86b5-055644b1973e" />
<img width="1920" height="1080" alt="Screenshot (241)" src="https://github.com/user-attachments/assets/4cc8b69a-7b36-4f57-b515-d59643ee1fdd" />
<img width="1920" height="1080" alt="Screenshot (240)" src="https://github.com/user-attachments/assets/2871632d-9e55-4803-b2e4-17c31aa2785a" />
<img width="1920" height="1080" alt="Screenshot (239)" src="https://github.com/user-attachments/assets/d09ee35b-d2cd-4644-94d4-db7d656d557b" />


---

## Project structure (recommended)

```
project-root/
├─ frontend/         # Vite + React app (TailwindCSS)
├─ backend/          # Express + Mongoose API
├─ .gitignore
├─ README.md
```

---

## Prerequisites

* Node.js (v16+)
* npm or yarn
* MongoDB (local or Atlas)
* Git

---

## 1) Clone & initialize

```bash
# clone (or use your existing folder)
git clone https://github.com/<YOUR-USERNAME>/<REPO>.git
cd <REPO>
```

---

## 2) One-time setup (global)

```bash
# configure git (if not done already)
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

---

## 3) Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Start backend in dev mode:

```bash
npm run dev
# (or) node index.js
```

---

## 4) Frontend setup

```bash
cd ../frontend
npm install
```

Create `.env` in `frontend/` (optional):

```
VITE_API_URL=http://localhost:5000/api
```

Start frontend dev server:

```bash
npm run dev
```

Open `http://localhost:5173` (or shown port).

---

## 5) Common tasks

* Add files and commit:

```bash
git add .
git commit -m "Meaningful message"
git push
```

* Create a GitHub repo and push (first push):

```bash
git remote add origin https://github.com/USERNAME/REPO.git
git branch -M main
git push -u origin main
```

---

## 6) Postman / API quick list

Base: `http://localhost:5000/api`

* `POST /auth/register` — register `{ name, email, password }`
* `POST /auth/login` — login `{ email, password }` -> returns `{ token, user }`
* `GET /users/me` — get profile (Authorization: Bearer token)
* `GET/POST/PUT/DELETE /notes` — CRUD (protected)

---

## 7) Deploy notes (short)

* **Backend**: host on Heroku / Render / Fly — set environment variables (MONGO_URI, JWT_SECRET). Use `Procfile` if needed.
* **Frontend**: build (`npm run build`) and deploy on Vercel / Netlify / GitHub Pages.
* Use CORS and restrict origins for production.

---

## 8) Security & production recommendations

* Use httpOnly secure cookies + refresh tokens for auth (avoid storing JWT in localStorage)
* Use rate-limiting and helmet in Express
* Use managed DB (MongoDB Atlas)
* Configure HTTPS, CSP, and strict CORS
* Store secrets in environment/secret manager

---

## 9) Troubleshooting

* If `lucide-react` import fails: `npm install lucide-react`
* If Tailwind arbitrary classes not working -> ensure Tailwind v3+ and restart dev server
* If full-page gradient not showing -> move gradient wrapper to outer container in `App.jsx` or use `h-screen`/`min-h-screen pt-24`

---

## 10) Useful gitignore (already suggested)

Make sure `.gitignore` contains:

```
node_modules/
frontend/node_modules/
backend/node_modules/
dist/
build/
.env
```

---

## 11) What I changed in UI (notes)

* Reworked navbar (floating, responsive) — you asked to stop changing it later.
* Created premium Login, Register, Dashboard, Notes pages with gradient + glassmorphism.
* Notes page uses glass cards and grid layout.

---

## 12) Next steps (optional)

* Add refresh token flow
* Migrate to Next.js if SSR is desired
* Add tests (jest/supertest)
* CI/CD with GitHub Actions

---

If you want, I can also create a ready-to-import **Postman collection**, or prepare a `deploy` branch with production configs.
