<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Go Do It 🚀 — Cartoon Motivational Goal Tracker

> **"Put money on the line. Stay accountable. Win."**

**Go Do It** is a full-stack commitment device that makes goal-setting stick by adding real financial stakes. Users set a goal, pick a deadline, and bet an amount on themselves — if they fail, they pay. It combines behavioral psychology (commitment contracts) with a fun, cartoon-inspired UI to make accountability actually feel good.

---

## ✨ Features

- 🎯 **5-Step Goal Wizard** — Guided flow: goal → deadline → stakes → identity → confirm
- 💳 **Real Payment Integration** — Razorpay processes payments (UPI, Cards, Netbanking) securely when a goal is failed
- 🔒 **Firebase Auth** — Email/password and Google Sign-In with persistent sessions
- 📊 **Personal Dashboard** — View open, completed, and failed goals in real time
- 🎨 **Cartoon Mascot** — Mood-reactive avatar that reacts to your progress
- 🎉 **Confetti Rewards** — Canvas-based confetti celebration on goal confirmation
- 🔐 **Server-Side Verification** — Backend HMAC-SHA256 signature verification; payments are never trusted from the frontend
- 📡 **Webhook Support** — Razorpay `payment.captured` webhooks with duplicate prevention
- 💬 **Floating Motivational Quotes** — Animated quotes drift across the landing page background

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, TypeScript, Vite, TailwindCSS |
| **Backend** | Vercel Serverless Functions (Node.js) |
| **Database** | Firebase Firestore |
| **Auth** | Firebase Authentication |
| **Payments** | Razorpay (INR — UPI, Cards, Netbanking) |
| **Hosting** | Vercel |
| **Animations** | canvas-confetti, CSS transitions |

---

## 🏗 Architecture

```
Browser (React + Vite)
    │
    ├── Firebase Auth   ─────────────────► Google / Email login
    ├── Firestore       ─────────────────► Goals, user data
    │
    └── Vercel Serverless API
            ├── POST /api/razorpay/create-order    ← Creates Razorpay order (secret key server-side)
            ├── POST /api/razorpay/verify-payment  ← HMAC-SHA256 signature verification
            └── POST /api/razorpay/webhook         ← Razorpay event listener (payment.captured)
```

All secret keys (`RAZORPAY_KEY_SECRET`, Firebase Admin credentials) live **only on the server** — never exposed to the browser.

---

## ⚡ Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/go-do-it.git
cd go-do-it
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
# Fill in your Firebase and Razorpay credentials
```

### 3. Run
```bash
npm run dev
```

Visit `http://localhost:5173`

> See [`.env.example`](.env.example) for the full list of required environment variables.

---

## 💰 Payment Flow

```
User sets goal with ₹100–₹1000 stake
         ↓
Deadline passes → User marks "FAILED"
         ↓
Clicks "I FAILED — PAY NOW"
         ↓
Razorpay Checkout opens (secure iframe)
         ↓
Frontend sends payment IDs to backend
         ↓
Backend verifies HMAC-SHA256 signature
         ↓
Firestore updated: goal → "failed_paid"
Payment record saved ✅
```

---

## 🔐 Security

- ✅ Razorpay secret key **never leaves the server**
- ✅ HMAC-SHA256 payment signature verification on every transaction
- ✅ Webhook signature validation
- ✅ Duplicate payment prevention via Firestore
- ✅ Firebase Admin SDK for privileged server-side Firestore writes
- ✅ All credentials loaded from environment variables

---

## 📁 Project Structure

```
├── api/
│   ├── lib/firebaseAdmin.ts      # Firebase Admin SDK (server-side)
│   └── razorpay/
│       ├── create-order.ts       # Creates Razorpay order
│       ├── verify-payment.ts     # Verifies payment + updates Firestore
│       └── webhook.ts            # Handles Razorpay webhooks
├── components/
│   ├── CommitmentForm.tsx        # 5-step goal creation wizard
│   ├── Dashboard.tsx             # Goal management dashboard
│   ├── PaymentButton.tsx         # Razorpay checkout trigger
│   ├── Mascot.tsx                # Mood-reactive cartoon avatar
│   └── AuthGate.tsx              # Auth prompt mid-flow
├── lib/
│   ├── firebase.ts               # Firebase client config
│   ├── firestore.ts              # Firestore CRUD helpers
│   └── razorpay.ts               # Razorpay client helpers
├── pages/                        # Route-level page components
├── context/AuthContext.tsx       # Global auth state
└── .env.example                  # Environment variable template
```

---

## 🚀 Deploy to Vercel

```bash
vercel
```

Set all environment variables in the Vercel Dashboard under **Settings → Environment Variables**.

Configure a Razorpay webhook:
- **URL:** `https://your-domain.vercel.app/api/razorpay/webhook`
- **Event:** `payment.captured`

---

## 📄 License

MIT
