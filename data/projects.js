// ============================================================
//  Dax's projects — edit this file to update the whole site!
//  Every page reads from here, so you only change things once.
// ============================================================

const projects = [
  {
    name: "Dax Host",
    emoji: "☁️",
    tagline: "Dark bot-hosting platform",
    description:
      "A dark green-and-blue hosting dashboard with bot templates, a wallet, tutorials and more. Hosting is KES 50 for a whole week, checked manually. Right now it is a demo/workspace version — real server hosting is the next step.",
    status: "Demo / workspace version",
    tech: ["HTML", "CSS", "JavaScript"],
    featured: true,
  },
  {
    name: "Dax AI",
    emoji: "🤖",
    tagline: "Coding helper chat",
    description:
      "An AI assistant named Dax that helps people learn and write code through chatting — learn, write code, debug and explain modes, with a language picker.",
    status: "Working",
    tech: ["JavaScript", "AI chat"],
    featured: true,
  },
  {
    name: "Dax Decrypt",
    emoji: "🔐",
    tagline: "Encrypt & decrypt tool",
    description:
      "A public tool that encrypts and decrypts data right in the browser with a password, plus Base64, Caesar cipher and hash tools. One tap to decrypt your own text.",
    status: "Live & public",
    tech: ["JavaScript", "Web Crypto"],
    featured: true,
  },
  {
    name: "DAX-MD",
    emoji: "💬",
    tagline: "My multi-platform bot",
    description:
      "My own bot with one shared coding-chat brain for WhatsApp, Telegram and my website. The code is built and tested; linking it live on WhatsApp is still in progress.",
    status: "Built — linking in progress",
    tech: ["Node.js", "Telegram", "WhatsApp API"],
    featured: false,
  },
  {
    name: "Dax Forex Bot",
    emoji: "📈",
    tagline: "Practice trading bot",
    description:
      "A paper-only EUR/USD forex bot using SMA crossover + RSI, stop-loss/take-profit, 1% risk per trade and a 3% daily loss limit. Practice money only — no broker, no real money.",
    status: "Practice / paper only",
    tech: ["Python"],
    featured: false,
  },
  {
    name: "Dax Website",
    emoji: "🌐",
    tagline: "Payments + bot hosting site",
    description:
      "The public Dax website with pricing, checkout and a bot hosting workspace. Payments are manual checks, and bot hosting is a front-end demo for now.",
    status: "Demo version",
    tech: ["HTML", "CSS", "JavaScript"],
    featured: false,
  },
  {
    name: "Dax Music",
    emoji: "🎵",
    tagline: "\"Dax on the Rise\"",
    description:
      "My song built from the hook: \"Dax on the rise, building my name, fifty bob a week and I'm changing the game.\" Full lyrics over a 102 BPM Afro-pop beat.",
    status: "Demo track made",
    tech: ["Afro-pop beat", "Songwriting"],
    featured: false,
  },
  {
    name: "Dax Portfolio",
    emoji: "💼",
    tagline: "This website",
    description:
      "This very portfolio — first built as a showcase page, now rebuilt by hand with Node.js, Express and EJS so I can learn how a real server works.",
    status: "You are here",
    tech: ["Node.js", "Express", "EJS"],
    featured: false,
  },
];

const skills = [
  "Learning JavaScript",
  "Node.js & Express",
  "EJS templates",
  "HTML & CSS",
  "Python basics",
  "Bots (Telegram / WhatsApp)",
  "Git & GitHub",
  "Songwriting",
];

module.exports = { projects, skills };
