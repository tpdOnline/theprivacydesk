/**
 * THE PRIVACY DESK — BLOG POSTS (EASY TO EDIT)
 * ============================================================
 * HOW TO ADD A NEW BLOG POST WITH IMAGE & TEXT (DIRECTLY ON GITHUB):
 * 1. Upload your image (JPG, PNG, WebP, or SVG) into the `assets/blog/` folder.
 * 2. Open this file (`posts.js`) and click Edit (pencil icon).
 * 3. Copy the template below and paste it at the TOP of `window.TPD_POSTS` (right after `[`).
 * 4. Fill in `id`, `date` (YYYY-MM-DD), `category`, `tags`, `title`, `image`, `excerpt`, and `content`.
 * 5. Commit! Home ("Latest from the blog"), Blog page, reading time, and Ctrl+K Search update automatically.
 *
 * AVAILABLE CATEGORIES (or type any new category name to auto-create a filter chip):
 * - "Introduction" | "Security" | "Guides" | "Web privacy" | "Basics"
 *
 * CONTENT BLOCKS YOU CAN USE INSIDE `content: [...]`:
 * - Plain paragraph:  "Write a regular paragraph here."
 * - Section heading:  { heading: "Your Subheading" }
 * - Inline image:     { image: "assets/blog/diagram.png", alt: "Image description", caption: "Optional caption" }
 * - Bullet list:      { list: ["First point", "Second point"] }
 * - Highlighted tip:  { tip: "Quick practical privacy tip." }
 *
 * COPY-PASTE TEMPLATE:
 * {
 *   id: "post-007",
 *   date: "2026-05-01",
 *   category: "Introduction",
 *   tags: ["privacy", "security"],
 *   title: "Your New Blog Post Title",
 *   image: "assets/blog/your-cover-image.jpg",
 *   imageAlt: "Short accessible description of your cover image",
 *   imageCaption: "Optional caption shown under the cover image",
 *   excerpt: "Short 1–2 sentence summary shown before clicking Read more.",
 *   content: [
 *     "First full paragraph of your article.",
 *     { heading: "Why this matters" },
 *     "Second paragraph explaining the idea clearly.",
 *     { image: "assets/blog/your-inline-image.png", alt: "Optional inline image", caption: "Optional caption" },
 *     { list: ["Practical step one", "Practical step two"] },
 *     { tip: "One actionable takeaway for readers." }
 *   ]
 * },
 */

window.TPD_POSTS = [
  {
    id: "post-007",
    date: "2026-12-30",
    category: "Introduction",
    tags: ["privacy", "rights", "introduction"],
    title: "Welcome to The Privacy Desk: why digital privacy belongs to everyone",
    image: "assets/blog/why-privacy-matters.svg",
    imageAlt: "Minimalist shield emblem representing digital privacy as a human right: autonomy, dignity, and user control",
    imageCaption: "Privacy is a fundamental human right — not a technical specialty reserved for experts.",
    excerpt: "Digital privacy is not about having something to hide. It is about autonomy, dignity, and having a say in how your personal information is collected and used.",
    content: [
      "Every day, ordinary internet users are asked to hand over location history, browsing habits, contact lists, and private conversations simply to communicate, learn, or work online. Over time, that trade has been normalized — even though it does not have to be.",
      { heading: "What privacy actually means" },
      "Privacy is the freedom to think, read, connect, and make choices without constant surveillance or profiling. Just as we lock our front doors and draw curtains at home without being accused of wrongdoing, protecting our digital lives is a healthy, everyday habit.",
      {
        list: [
          "Learn clearly: Straightforward, jargon-free articles and guides anyone can follow.",
          "Switch gradually: Vetted, privacy-respecting alternatives to everyday apps.",
          "Protect locally: Free browser-based tools that run 100% on your device with zero uploads."
        ]
      },
      { tip: "New here? Start with our Interactive Privacy Checkup to benchmark your setup in under three minutes." }
    ]
  },
  {
    id: "post-006",
    date: "2026-12-30",
    category: "Security",
    tags: ["2fa", "totp", "accounts"],
    title: "Why authenticator apps beat SMS for two-factor security",
    image: "assets/blog/totp-2fa-guide.svg",
    imageAlt: "Comparison showing SMS codes exposed to SIM-swap risk versus offline 30-second TOTP authenticator codes",
    imageCaption: "App-based TOTP codes are generated locally on your device every 30 seconds — no cell network required.",
    excerpt: "SMS login codes are better than nothing, but they rely on carrier networks and phone numbers. Switching to an offline authenticator app closes the SIM-swap gap in minutes.",
    content: [
      "Two-factor authentication (2FA) adds a second lock to your accounts so a stolen password alone is not enough to break in. However, not all second factors offer the same level of protection.",
      { heading: "The hidden weakness of SMS codes" },
      "When a website texts you a 6-digit login code, that message travels over telecom networks that were never built for modern security. Attackers can hijack a phone number through SIM-swapping or social-engineering a mobile carrier, intercepting your login codes without ever touching your phone.",
      {
        image: "assets/blog/totp-flow.svg",
        alt: "Diagram showing how a shared secret key plus the current 30-second UTC window generates a 6-digit TOTP code offline",
        caption: "How offline TOTP works: your device combines a stored secret key with the current time to calculate a one-time code."
      },
      { heading: "How to switch in under five minutes" },
      {
        list: [
          "Install an open-source authenticator app such as Aegis (Android), Ente Auth (cross-platform), or KeePassXC (desktop).",
          "Start with your three highest-value accounts: primary email, password manager, and banking.",
          "Save your recovery backup codes offline (printed or in an encrypted vault) before turning off SMS 2FA."
        ]
      },
      { tip: "You can test or verify any Base32 TOTP secret 100% locally using our 2FA / TOTP Authenticator tool." }
    ]
  },
  {
    id: "post-005",
    date: "2026-12-28",
    category: "Guides",
    tags: ["aliases", "email", "tracking"],
    title: "Why one email address for everything is a privacy risk",
    image: "assets/blog/email-aliases.svg",
    imageAlt: "Diagram of separate email aliases forwarding through a privacy shield to one hidden primary inbox",
    imageCaption: "Unique email aliases isolate every website sign-up so your real inbox stays private.",
    excerpt: "Your primary email acts like a universal tracking ID across data brokers and breached databases. Here is how email aliases break that chain.",
    content: [
      "Most people use a single email address for banking, social media, newsletters, shopping, and free trials. Whenever any one of those websites suffers a data breach or sells its marketing list, your real inbox becomes a permanent identifier linking your accounts together.",
      { heading: "How email aliases protect you" },
      "An email alias forwards messages to your real inbox without exposing your real address. If a shopping site starts spamming you or gets compromised, you immediately know who leaked your data and can turn that single alias off.",
      {
        list: [
          "Use +aliases (like you+shopping@domain.com) for quick inbox filtering with our Email Alias Helper.",
          "Use dedicated forwarding services like SimpleLogin, Addy.io, or Proton Pass for true address masking.",
          "Keep your primary email strictly for banking, government services, and trusted family contacts."
        ]
      },
      { tip: "Try our local Email Alias Helper tool to generate clean site-specific aliases in seconds." }
    ]
  },
  {
    id: "post-004",
    date: "2026-12-28",
    category: "Security",
    tags: ["exif", "photos", "metadata"],
    title: "Hidden GPS inside your photos: what EXIF metadata reveals",
    image: "assets/blog/photo-exif-gps.svg",
    imageAlt: "Illustration of a digital photo with hidden GPS coordinates, camera model, and timestamp EXIF tags being removed locally",
    imageCaption: "Every raw smartphone photo can carry exact GPS coordinates, lens info, and timestamps inside its file header.",
    excerpt: "Every smartphone photo can silently embed your exact GPS coordinates, camera model, and timestamp. Learn how to inspect and strip it before sharing.",
    content: [
      "When you snap a photo on your phone or DSLR, the image file stores far more than pixels. Hidden Exchangeable Image File Format (EXIF) headers often record the exact latitude and longitude of your home, your phone model, lens serial number, and editing software.",
      { heading: "When social apps don't strip metadata" },
      "While some major social platforms strip EXIF on upload, messaging apps when sending files as 'Documents', email attachments, forums, and cloud links frequently preserve every byte of hidden metadata.",
      {
        list: [
          "Disable Location permissions for your Camera app unless you genuinely need geotagged albums.",
          "Run sensitive photos through a browser-local EXIF remover before emailing or posting them.",
          "Never upload private photos to online cloud metadata strippers — strip them locally on your device."
        ]
      },
      { tip: "Use our 100% browser-local Photo Metadata / EXIF Remover to inspect and scrub photos with zero uploads." }
    ]
  },
  {
    id: "post-003",
    date: "2026-12-28",
    category: "Web privacy",
    tags: ["urls", "trackers", "links"],
    title: "How link trackers follow you across every click",
    image: "assets/blog/url-tracking-clean.svg",
    imageAlt: "Illustration showing tracking parameters like utm_source, fbclid, and si stripped from a URL to create a clean private link",
    imageCaption: "Everything after the question mark in a shared link is often a tracking tag — not part of the page itself.",
    excerpt: "Those long strings of utm_, fbclid, and si parameters on shared links do more than measure traffic — they tie your social graph together across platforms.",
    content: [
      "Next time you copy a link from a social feed, newsletter, or video app, look closely at the end of the address. Parameters like fbclid, gclid, igshid, and si act as unique breadcrumbs identifying who shared the link and where you clicked it.",
      { heading: "Why cleaning links matters before you share" },
      "Even if you use a privacy-focused browser, pasting an uncleaned URL into a group chat or public post can reveal which account generated that share token and let platforms map relationships between people who never connected on their network.",
      {
        list: [
          "Strip tracking parameters before sharing links in messaging apps, emails, or social posts.",
          "Watch out for redirect wrappers (like google.com/url or l.facebook.com) that log your destination before forwarding you.",
          "Use browsers with built-in query-parameter stripping such as Brave, Firefox (Strict mode), or LibreWolf."
        ]
      },
      { tip: "Paste any messy link into our local URL Tracking Cleaner to strip 120+ trackers and unwrap hidden redirects." }
    ]
  },
  {
    id: "post-002",
    date: "2026-12-1228",
    category: "Basics",
    tags: ["privacy", "passwords", "starter"],
    title: "Building a calm, private digital setup in 15 minutes",
    image: "assets/blog/privacy-basics.svg",
    imageAlt: "Four pillars of everyday digital privacy: unique passwords, app-based 2FA, private browser and search, and email aliases",
    imageCaption: "Strong everyday privacy comes from four simple habits — not extreme complexity.",
    excerpt: "Digital privacy does not require disappearing off the grid. Four practical, low-effort changes eliminate most everyday tracking and account risks.",
    content: [
      "Many people put off improving their online privacy because it feels overwhelming. In reality, a handful of high-impact defaults do the heavy lifting without slowing down your daily routine.",
      { heading: "Four habits that cover 80% of everyday risk" },
      {
        list: [
          "Move reused passwords into an open-source password manager like Bitwarden or KeePassXC.",
          "Turn on app-based two-factor authentication (2FA) for your email and financial accounts.",
          "Switch to a privacy-respecting browser and search engine to cut passive ad-network profiling.",
          "Use email aliases for new sign-ups and review which phone apps truly need your location or contacts."
        ]
      },
      "Privacy is about having a say in how information about you is collected, used, and shared. Start with one small step today and build from there at your own pace.",
      { tip: "Run our Interactive Privacy Checkup to benchmark your current setup and get a prioritized checklist." }
    ]
  },
{
    id: "post-001",
    date: "2026-12-27",
    category: "Introduction",
    tags: ["launch", "privacy", "introduction"],
    title: "Launching The Privacy Desk: Privacy Made Simple",
    image: "assets/blog/welcome-to-the-privacy-desk.svg",
    imageAlt: "Welcome to The Privacy Desk — Your Data, Your Rights. You Deserve Privacy.",
    imageCaption: "Independent, zero-tracking privacy education and browser-local tools.",
    excerpt: "We are excited to launch The Privacy Desk — a calm, tracker-free space for clear privacy education, vetted app alternatives, and free browser-local tools.",
    content: [
      "Today, we are officially launching The Privacy Desk (theprivacydesk.online) with one simple goal: making digital privacy easy to understand and practical for everyone.",
      { heading: "What we do" },
      "Online privacy should not require a technical background. Here, we share plain-language articles, curated privacy-friendly alternatives to everyday apps, and step-by-step guides to help you take control of your personal data.",
      { heading: "Free tools that run on your device" },
      {
        list: [
          "Password, Passphrase, Username, and 2FA (TOTP) generators",
          "Photo Metadata / EXIF Remover and Private QR Code Generator",
          "AES-256-GCM Text & File Encryptor and SHA-256 File Hash Verifier",
          "URL Tracking Cleaner, Email Alias Helper, Browser Fingerprint Checker, and Privacy Checkup"
        ]
      },
      { tip: "Every tool runs 100% locally inside your browser — zero uploads, zero cookies, and zero tracking." }
    ]
  }
];
