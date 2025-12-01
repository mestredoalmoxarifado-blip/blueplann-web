DarkPlann - Web (Complete project)
=================================

This package contains a ready-to-run React + Vite project for DarkPlann web app.

What's included:
- React app (Vite)
- Login with Google (Firebase) placeholder and EmailJS welcome email integration
- Dashboard with editable sheet, automatic 'sobra' calculation, special monthly total (day 20 + 5th business day)
- Export CSV and TXT (simple PDF placeholder)
- Logo SVG placeholder and font placeholder (Linux Libertine)
- Instructions to configure Firebase, EmailJS, env vars and deploy to Vercel

Quick start:
1. Install dependencies:
   npm install

2. Create a .env file at project root with:
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_EMAILJS_SERVICE_ID=...
   VITE_EMAILJS_TEMPLATE_ID=...
   VITE_EMAILJS_PUBLIC_KEY=...

3. Run locally:
   npm run dev

4. Push to GitHub and deploy with Vercel (or Netlify).

Notes:
- Email sending uses EmailJS public API (client-side). For production prefer a server-side email provider (Brevo/SendinBlue) or Cloud Functions.
- Replace logo.svg and add the Linux Libertine font file in public/fonts for the brand look.
