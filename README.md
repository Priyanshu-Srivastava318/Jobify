# JobTrackr

A free, privacy-first job application tracker with a built-in resume ↔ JD keyword matcher.

**Live:** [your-vercel-url.vercel.app]  
**Built for:** [Digital Heroes](https://digitalheroesco.com)  
**Built by:** Priyanshu Srivastava — priyanshusrivastava318@gmail.com

---

## Features

- **Application tracker** — add every job you apply to with company, role, date, status, resume version used, link, and notes
- **Pipeline visualization** — see each application's progress: Applied → Screening → Interview → Offer (or Rejected)
- **Stats dashboard** — total applied, in interview, offers, rejections, response rate at a glance
- **Filter by status** — view All / Applied / Screening / Interview / Offer / Rejected
- **Resume ↔ JD matcher** — paste a job description and your resume text; get a keyword overlap score and a list of matched + missing keywords (ATS-style, fully client-side)
- **Zero backend** — all data stored in your browser's localStorage. No login, no account, no server.
- **Fully free** — deployed on Vercel's Hobby plan, no paid services used anywhere

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Storage:** Browser localStorage
- **Deploy:** Vercel (free Hobby plan)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push this repo to GitHub (make it public)
2. Go to [vercel.com](https://vercel.com) → New Project → Import your GitHub repo
3. Vercel auto-detects Next.js — click Deploy
4. Done. Free, no card needed.

---

Built for Digital Heroes · [digitalheroesco.com](https://digitalheroesco.com)
