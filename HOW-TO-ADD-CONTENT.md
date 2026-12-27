# How to Add New Tools, Resources & Blog Posts (No Full Code Edits Needed!)

Everything on **The Privacy Desk** is now driven by simple data files. You can edit these files directly on GitHub without modifying the core HTML, header, or footer.

---

## 1. Add a New Blog Post (`posts.js`)
Open **`posts.js`** and paste a new object at the **top** of `window.TPD_POSTS`:

```js
{
  id: "post-005",
  date: "2026-04-01",
  category: "Guides",
  tags: ["vpn", "dns"],
  title: "Your New Article Title",
  excerpt: "1–2 sentence summary shown on the Home and Blog pages.",
  content: [
    "First paragraph of your article.",
    { heading: "Key Steps" },
    { list: ["First bullet point", "Second bullet point"] },
    { tip: "Optional highlighted privacy tip." }
  ]
},
```
**Result:** Automatically updates the Blog page, Home "Latest from the Blog", reading time, category chips, and `Ctrl+K` Quick Search!

---

## 2. Add a New Product / Resource (`resources.js` + `brand-icons.js`)
Open **`resources.js`**, find the category (e.g. `email`, `browsers`, `vpn`), and add one object inside `items: [ ... ]`:

```js
{
  name: "Proton Calendar",
  icon: "proton-mail",          // Any key from brand-icons.js (or leave blank for monogram)
  iconUrl: "",                  // Optional: path like "assets/icons/proton-calendar.svg"
  replaces: "Google Calendar",
  url: "https://proton.me/calendar",
  level: "Beginner",            // Beginner | Intermediate | Advanced
  tag: "Open Source",
  jurisdiction: "Switzerland",
  platforms: ["Web", "iOS", "Android"],
  openSource: true,
  freeTier: true,
  desc: "End-to-end encrypted calendar that protects event titles, locations, and attendees."
},
```
To add a brand-new SVG icon, either:
- Add a 3-line entry to **`brand-icons.js`**, **OR**
- Drop an `.svg`/`.png` file into `assets/` and set `iconUrl: "assets/my-icon.svg"` in `resources.js`.

---

## 3. Add a New Privacy Tool (`tools/_tool-template.html` + `tools-data.js`)
1. Duplicate **`tools/_tool-template.html`** and rename it (e.g., `tools/my-tool.html`).
2. Add your tool UI inside `<main>` and link your JS file at the bottom. (Header, Footer, Theme toggle, and `Ctrl+K` Search are injected automatically!)
3. Add **one object** to **`tools-data.js`**:

```js
{
  id: "my-tool",
  name: "My New Privacy Tool",
  href: "tools/my-tool.html",
  category: "Web & Tracking",
  badge: "New · 100% Local",
  featured: false,
  desc: "Short 1-sentence description of what it does locally.",
  keywords: "search keywords here",
  icon: "checkup"
},
```
**Result:** Your new tool automatically appears in `tools.html`, in the **Footer on every single page**, and in `Ctrl+K` Quick Search!

---

## 4. Update Contact Email or Social Media Links (`site-config.js`)
Open **`site-config.js`** and update `email` or `socials`. Every page's header and footer updates automatically.
