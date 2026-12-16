// ============================================================
//  Dax Portfolio — Express + EJS server
//  Run it with:  npm install   then   npm start
//  Then open:    http://localhost:3000
// ============================================================

const express = require("express");
const path = require("path");
const { projects, skills } = require("./data/projects");

const app = express();
const PORT = process.env.PORT || 3000;

// Tell Express: pages are EJS templates inside the views/ folder
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve CSS (and any future images) from the public/ folder
app.use(express.static(path.join(__dirname, "public")));

// ---------- Routes (the pages of the site) ----------

// Home page — hero + featured projects
app.get("/", (req, res) => {
  res.render("index", {
    title: "Dax — Portfolio",
    page: "home",
    featured: projects.filter((p) => p.featured),
    projectCount: projects.length,
  });
});

// All projects
app.get("/projects", (req, res) => {
  res.render("projects", {
    title: "Projects — Dax",
    page: "projects",
    projects,
  });
});

// About Dax
app.get("/about", (req, res) => {
  res.render("about", {
    title: "About — Dax",
    page: "about",
    skills,
    projectCount: projects.length,
  });
});

// ---------- 404: page not found ----------
// This runs when no route above matches the address.
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Page not found — Dax",
    page: "",
  });
});

app.listen(PORT, () => {
  console.log(`✅ Dax Portfolio is running at http://localhost:${PORT}`);
});
