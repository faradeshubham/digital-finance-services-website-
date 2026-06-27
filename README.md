# Eranova Technologies | Digital Asset Services Website

A premium, responsive, and type-safe landing platform for Eranova Technologies built using React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

---

## 🚀 Tech Stack

- **Framework:** Vite + React 19 (TypeScript)
- **Styling:** Tailwind CSS v4 (with `@tailwindcss/vite` configuration)
- **Routing:** React Router v7
- **Form Management:** React Hook Form
- **Schema Validation:** Zod
- **Icons:** Lucide React
- **Animations:** Framer Motion

---

## 📂 Project Structure

```text
src/
├── assets/         # Project logos & static images
├── components/     # Reusable layout and UI elements
│   ├── ui/         # Reusable UI primitives (Buttons, input selectors)
│   ├── Navbar.tsx  # Sticky header with responsive drawer navigation
│   ├── Footer.tsx  # Link mapping, details and social media anchors
│   └── Layout.tsx  # Base shell containing the layout outlets and background mesh lights
├── data/           # Structured mock data
│   └── platforms.ts # Token packages, streaming networks and FAQs mock database
├── lib/            # Shared utilities
│   └── utils.ts    # Class merger tailwind cn utility
├── pages/          # Main views
│   ├── Home.tsx    # Interactive landing page with tabbed services & accordions
│   ├── TopUp.tsx   # 3-step wizard flow for token purchases
│   ├── Withdrawal.tsx # Payout requests with dynamic fee calculations
│   ├── PrivacyPolicy.tsx # Privacy policies document
│   └── Terms.tsx   # Terms & Conditions document
├── schemas/        # Zod input validation schemas
│   ├── topUpSchema.ts
│   └── withdrawalSchema.ts
├── App.tsx         # Route router configuration mappings
├── index.css       # Custom scrollbars, global classes, and Tailwind directives
└── main.tsx        # App entry mounting point
```

---

## ⚙️ Project Setup & Installation

Follow these steps to run the application locally:

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **npm** installed on your system.

### 2. Install Dependencies
Run the following command in the project directory to install all packages:
```bash
npm install
```

### 3. Run Development Server
Start the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 4. Production Build
Compile and bundle the project for static hosting:
```bash
npm run build
```
This produces optimized production assets inside the `/dist` directory.

---

## 💡 Assumptions

- **Mock Flow**: Payouts and token purchases are processed as tickets. Upon form submission, they simulate network API latency before prompting the user to confirm their receipt code via a direct WhatsApp link.
- **Reseller Vault ID**: Payout transfers assume the user has sent their streaming diamonds to Eranova's verified reseller node (`ERANOVA_RESIDUAL_VAULT_901`) beforehand.
- **Escrow Mechanics**: For YouTube, Instagram, and Facebook trading, the contact ticket triggers a pricing review process handled by backend manual audit managers.

---

## 🔮 Future Improvements

- **Database Link**: Connect form payloads directly to a cloud database (e.g., Supabase, Firebase) to log transaction statuses.
- **Payment Gateway**: Integrate Razorpay or Stripe to process card/UPI top-ups directly.
- **Authentication**: Add JWT or OAuth logins for client tracking and order dashboards.
- **Manager Panel**: Create an admin view to mark top-ups as "Delivered" and payouts as "Transferred".
