THE PRIVACY DESK — WEBSITE PACKAGE
==================================

PROJECT FILES
-------------
index.html          Homepage
blog.html           Blog feed and editable post cards
styles.css          Shared responsive styling
script.js           Menu interactions and automatic copyright year
assets/tpd-logo.svg Fallback titanium padlock logo

YOUR LOGO
---------
The original logo image mentioned in the earlier README was not included in
the uploaded files. This package therefore includes a custom SVG fallback.
When you have your own icon image ready:
1. Put it inside the assets folder (for example: assets/tpd-logo.webp).
2. In index.html and blog.html, replace every "assets/tpd-logo.svg" with
   "assets/tpd-logo.webp".
3. You can also replace the SVG file itself if you prefer to keep the current
   filename (keep the extension and file contents consistent).

EDIT THE ABOUT PARAGRAPH
------------------------
Open index.html and search for:
  class="editable-copy"
Replace the placeholder paragraph with your final About description.

ADD A BLOG POST
---------------
Open blog.html and find the comment "NEWEST POST".
1. Copy one complete <article class="post-card"> ... </article> block.
2. Paste it ABOVE the older posts. Newest post must stay at the top.
3. Change:
   - ARTICLE number (e.g. ARTICLE 003)
   - date text and datetime value (YYYY-MM-DD)
   - category
   - title
   - image or image placeholder
   - article description
   - read-more link
4. For a real image, put it in assets/ and use:
   <div class="post-image">
     <img src="assets/your-image.jpg" alt="A useful description">
   </div>

CONTACT EMAIL
-------------
All Contact links open the visitor's default email app with:
contact@theprivacydesk.online

GITHUB PAGES DEPLOYMENT
-----------------------
1. Create or open your GitHub repository.
2. Upload the CONTENTS of this folder to the repository root (not the outer
   folder itself). Keep index.html at the root.
3. Commit the files.
4. In the repository, open Settings > Pages.
5. Under Build and deployment, choose "Deploy from a branch".
6. Select the main branch and /(root), then Save.
7. GitHub Pages will publish the site.

CUSTOM DOMAIN
-------------
For the domain theprivacydesk.online:
1. In GitHub repository Settings > Pages, enter the custom domain:
   theprivacydesk.online
2. Add the DNS records requested by GitHub at your domain registrar.
   Commonly, apex domains use GitHub Pages A records and www uses a CNAME,
   but follow the exact current values shown by GitHub.
3. Once DNS is configured and verified, enable Enforce HTTPS.

IMPORTANT
---------
This is a static website. It does not include a database, admin dashboard,
or automatic blog editor. To publish a post, edit blog.html and upload the
updated file to GitHub. GitHub Pages hosting is free for public repositories
under its standard usage limits. A custom domain registration/renewal is
separate and may have a fee.
