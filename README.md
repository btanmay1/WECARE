# WECARE 2027

**A website for an international conference on water, environment and ecology at Thapar Institute, Patiala.**

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square) ![React](https://img.shields.io/badge/React-20232A?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square) ![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square)

📅 25–26 March 2027 · 📍 TIET, Patiala

<p align="center"><img src="public/images/hero/tiet_admin.jpg" alt="Thapar Institute campus" width="720"></p>

## What visitors can do

<p align="center"><img src="docs/diagrams/what-visitors-can-do.png" alt="What visitors can do: Home, Learn themes, speakers, committee, Submit call for papers, dates, guidelines, Attend registration, venue, stay, Connect contact, newsletter, sponsors" width="391"></p>

## How it is built

| | |
|---|---|
| ⏳ **Live countdown** | One config file sets the dates for the whole site |
| 📱 **Any screen** | Responsive layout with a mobile menu |
| ✅ **Checked forms** | Contact and newsletter input is validated on the server |
| 🔎 **Search friendly** | Sitemap, robots file and social preview image |

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Edit names, dates and links in [`src/config/site.ts`](src/config/site.ts), and announcements in [`content/announcements`](content/announcements).
