/**
 * THE PRIVACY DESK — BLOG POSTS
 * ============================================================
 * How to add a NEW blog post (directly on GitHub):
 * 1. Open this file (posts.js) and click Edit (pencil icon).
 * 2. Copy the template below and paste it at the TOP of window.TPD_POSTS (right after `[`).
 * 3. Change id, date (YYYY-MM-DD), category, tags, title, excerpt, and content.
 * 4. Commit changes — Home, Blog, and Global Search (Ctrl+K) update automatically!
 *
 * Rich content blocks supported inside `content: [...]`:
 * - Plain string: "Regular paragraph text."
 * - Subheading:   { heading: "Section Title" }
 * - Bullet list:  { list: ["Point one", "Point two"] }
 * - Callout tip:  { tip: "Quick practical privacy tip." }
 *
 * Template:
 * {
 *   id: "post-005",
 *   date: "2026-04-01",
 *   category: "Digital privacy",
 *   tags: ["passwords", "2fa"],
 *   title: "Your post title here",
 *   excerpt: "Short 1-2 sentence summary shown before clicking Read more.",
 *   content: [
 *     "First full paragraph of your article.",
 *     { heading: "Practical steps" },
 *     { list: ["Step one", "Step two"] },
 *     { tip: "Use a dedicated password manager." }
 *   ]
 * },
 */

window.TPD_POSTS = [
  {
    id: "post-004",
    date: "2026-03-15",
    category: "Guides",
    tags: ["aliases", "email", "tracking"],
    title: "Why one email address for everything is a privacy risk",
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
    id: "post-003",
    date: "2026-02-10",
    category: "Security",
    tags: ["exif", "photos", "metadata"],
    title: "Hidden GPS inside your photos: what EXIF metadata reveals",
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
    id: "post-002",
    date: "2026-01-01",
    category: "Digital privacy",
    tags: ["basics", "passwords", "permissions"],
    title: "Make informed choices online",
    excerpt: "A practical introduction to making thoughtful choices about your personal information and the services you use online.",
    content: [
      "Your personal information moves through many services every day. Taking a moment to review privacy settings, app permissions, and account security can help you make more informed decisions.",
      "Start with the settings you can control: use unique passwords, enable two-step verification, and think carefully before granting an app access to your location, camera, or contacts.",
      { tip: "Run our Interactive Privacy Checkup to benchmark your current setup and get a prioritized checklist." }
    ]
  },
  {
    id: "post-001",
    date: "2025-12-01",
    category: "Introduction",
    tags: ["privacy", "rights"],
    title: "Why your digital privacy matters",
    excerpt: "Privacy is about having a say in how information about you is collected, used, and shared.",
    content: [
      "Digital privacy is part of everyday life. It can affect your safety, autonomy, and ability to make choices without unnecessary exposure.",
      "Understanding basic privacy practices is a useful first step toward taking greater control of your digital life."
    ]
  }
];
