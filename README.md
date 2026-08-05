This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel (via GitHub)

This repo is git-ready. To deploy:

1. **Create a new GitHub repository** (on github.com, don't initialize it with a README/gitignore).
2. **Push this project to it:**
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git branch -M main
   git push -u origin main
   ```
3. **Import the repo on Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select "Import Git Repository" and choose the repo you just pushed
   - Vercel auto-detects Next.js — leave the default build settings (`npm run build`)
   - Click **Deploy**

That's it — every future `git push` to `main` will automatically redeploy the site. This keeps the API routes (`/api/contact`, `/api/newsletter`, `/api/registration-status`, `/api/announcements`) fully working, unlike static hosts such as GitHub Pages.

### Environment variables
If any API routes need secrets (e.g. an email service key for the contact form), add them under Vercel → Project Settings → Environment Variables before deploying, and mirror them in a local `.env.local` (already gitignored) for development.
