# Gilbert Irumva — Full-Stack Portfolio

Modern, high-performance personal portfolio and case-study platform built with **Next.js 15 (App Router)**, **React 19**, and **Tailwind CSS**, optimized for zero-maintenance deployment on **Vercel**.

## 🚀 Key Features

- **Next.js 15 App Router**: Server-rendered layouts, metadata API, and fast serverless edge execution.
- **Richer Case Studies**: Comprehensive breakdowns of problems, system architectures, key features, and measurable business outcomes.
- **Vercel Serverless Contact API (`/api/contact`)**: Automated email delivery to Gmail via the **Resend API**, with input validation and graceful fallback.
- **Tailwind CSS Design System**: Custom dark palette, glassmorphism cards, micro-interactions, and responsive layouts.
- **100% SEO Ready**: OpenGraph social preview tags, semantic HTML5, and accessible ARIA attributes.
- **Complete Profile Depth**: Experience timeline, skills matrix, client testimonials with real photos, services, and downloadable resume.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Library**: React 19
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Icons**: Lucide React
- **Email Delivery**: Resend REST API
- **Deployment & Hosting**: Vercel

---

## 💻 Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for local testing):**
   ```bash
   cp .env.example .env.local
   ```
   Add your `RESEND_API_KEY` from [Resend](https://resend.com). *(If omitted, contact submissions run in mock mode so you can test seamlessly).*

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 🌐 Deploy to Vercel (One-Click)

1. Push this repository to **GitHub**:
   ```bash
   git add .
   git commit -m "Rebuild portfolio with Next.js 15, Tailwind CSS & Vercel serverless API"
   git push origin main
   ```

2. Log into [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import this GitHub repository (`My-folio`).
4. Under **Environment Variables**, add:
   - `RESEND_API_KEY`: Your key from [Resend](https://resend.com)
   - `CONTACT_RECEIVER_EMAIL`: `gilbertirumva25@gmail.com`
   - `RESEND_FROM_EMAIL`: `onboarding@resend.dev` (or your custom domain)
5. Click **Deploy**. Vercel will automatically build and publish your Next.js site with a global CDN and serverless API endpoints!
