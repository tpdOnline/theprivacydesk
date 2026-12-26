/**
 * THE PRIVACY DESK — BLOG POSTS
 * ============================================================
 * How to add a new blog post (directly on GitHub):
 * 1. Open this file (posts.js) in your GitHub repository and click Edit (pencil icon).
 * 2. Copy the template below and paste it at the TOP of window.TPD_POSTS (right after `[`).
 * 3. Change id, date (YYYY-MM-DD), category, title, excerpt, and content paragraphs.
 * 4. Click "Commit changes". Both the Blog page and "LATEST FROM THE BLOG" on the Home page
 *    will automatically update to show your newest post!
 *
 * Template:
 * {
 *   id: "post-003",
 *   date: "2026-02-01",
 *   category: "Digital privacy",
 *   title: "Your post title here",
 *   excerpt: "Short 1-2 sentence summary shown before clicking Read more.",
 *   content: [
 *     "First full paragraph of your article.",
 *     "Second full paragraph of your article."
 *   ]
 * },
 */

window.TPD_POSTS = [
  {
    id: "post-002",
    date: "2026-01-01",
    category: "Digital privacy",
    title: "Make informed choices online",
    excerpt: "A practical introduction to making thoughtful choices about your personal information and the services you use online.",
    content: [
      "Your personal information moves through many services every day. Taking a moment to review privacy settings, app permissions, and account security can help you make more informed decisions.",
      "Start with the settings you can control: use unique passwords, enable two-step verification, and think carefully before granting an app access to your location, camera, or contacts."
    ]
  },
  {
    id: "post-001",
    date: "2025-12-01",
    category: "Introduction",
    title: "Why your digital privacy matters",
    excerpt: "Privacy is about having a say in how information about you is collected, used, and shared.",
    content: [
      "Digital privacy is part of everyday life. It can affect your safety, autonomy, and ability to make choices without unnecessary exposure.",
      "Understanding basic privacy practices is a useful first step toward taking greater control of your digital life."
    ]
  }
];
