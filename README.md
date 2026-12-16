# ☁️ Dax Portfolio — Express + EJS

My portfolio website, built with **Node.js**, **Express** and **EJS**.
It shows my projects — Dax Host, Dax AI, Dax Decrypt, DAX-MD, my practice
forex bot, the Dax Website, my song "Dax on the Rise", and this portfolio —
with honest status labels for each one.

> "Dax on the rise, building my name, fifty bob a week and I'm changing the game."

## ▶️ Run it on your computer

You need [Node.js](https://nodejs.org) version 18 or newer.

```bash
npm install   # 1. download Express and EJS (only the first time)
npm start     # 2. start the server
```

Then open **http://localhost:3000** in your browser. 🎉

To stop the server, press `Ctrl + C` in the terminal.

## 🗂️ Project structure (simple version)

```
my-portfolio/
├── server.js            ← The brain: starts Express, defines the pages (routes)
├── package.json         ← Lists the tools we use (express, ejs) and the start command
├── data/
│   └── projects.js      ← ⭐ All my projects & skills live here — edit this file
│                           to update the whole website at once
├── views/               ← The pages, written in EJS (HTML + a little JavaScript)
│   ├── index.ejs        ← Home page
│   ├── projects.ejs     ← All projects page
│   ├── about.ejs        ← About me page
│   ├── 404.ejs          ← "Page not found" page
│   └── partials/        ← Reusable pieces used by every page
│       ├── header.ejs   ← Top of every page (logo + menu)
│       ├── footer.ejs   ← Bottom of every page
│       └── project-card.ejs  ← One project card (reused for every project)
└── public/
    └── css/
        └── style.css    ← All the colours and layout (dark green/blue, like Dax Host)
```

### How it works, in plain words

1. You visit a page, e.g. `/projects`.
2. `server.js` hears the request and picks the matching route.
3. The route takes the project list from `data/projects.js` and hands it to
   the EJS template in `views/`.
4. EJS fills the template with the data (that `<%= ... %>` stuff) and sends
   finished HTML to your browser.
5. `public/css/style.css` makes it look good.

**Want to add a project?** Just add one more block to the list in
`data/projects.js` — it appears on the site automatically. No HTML editing!

## 🚀 Putting it online (deployment)

⚠️ **GitHub Pages cannot run this site.** GitHub Pages only serves plain
HTML/CSS/JS files — it has no Node.js server, so Express won't run there.
GitHub is still the perfect home for the *code* (that's where this repo lives).

To put the live site online, use any host that runs Node.js, for example:

- [Render](https://render.com) — free tier available
- [Railway](https://railway.app)
- [Fly.io](https://fly.io)
- A VPS (your own small server)

On those hosts the recipe is the same:

1. Connect your GitHub repository.
2. Build command: `npm install`
3. Start command: `npm start`
4. The host gives your app a `PORT` number automatically — `server.js`
   already reads it (`process.env.PORT`), so no changes are needed.

## 🛠️ Built with

- [Node.js](https://nodejs.org) — runs JavaScript on the server
- [Express](https://expressjs.com) — the web framework (routes, static files)
- [EJS](https://ejs.co) — templates that mix HTML with data

---

Made by **Dax** ([@christianodakunha-cloud](https://github.com/christianodakunha-cloud))
in Kenya 🇰🇪 — learning to code, one project at a time.
