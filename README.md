# RK's Academy

A clean React + Vite starter for a professional Physics learning platform.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Netlify
1. Push this folder to a GitHub repository.
2. In Netlify, import the repository.
3. Build command: `npm run build`
4. Publish directory: `dist`

## Project status
This is a working frontend starter with navigation, responsive layouts, a dashboard, unit overview, flashcards, quiz interaction and formula reference.

Authentication, persistent student records, secure admin tools and Google Sheets integration are not connected yet. Configure those through a backend such as Supabase before collecting real student information. Never put service-role keys or webhook secrets in frontend code.

Replace sample content with verified syllabus material and teacher-approved questions before publishing for students.