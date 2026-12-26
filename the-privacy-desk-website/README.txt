THE PRIVACY DESK WEBSITE
=======================

Files:
- index.html: homepage
- blog.html: blog feed
- styles.css: all visual styling
- script.js: mobile menu and current year
- assets/tpd-logo.webp: your supplied TPD padlock logo

PUBLISH ON GITHUB PAGES:
1. Upload all files and the assets folder to the root of your GitHub Pages repository.
2. Keep index.html in the repository root.
3. Commit/push changes. GitHub Pages will publish automatically.

YOUR LOGO:
Your supplied TPD padlock icon is already installed as assets/tpd-logo.webp.
It is used in the header, blog profile/avatar, and browser favicon.

CUSTOMIZE ABOUT TEXT:
Open index.html and find the paragraph with class="editable-copy".
Replace its text with your own About paragraph.

ADD A BLOG POST:
Open blog.html. Copy one complete <article class="post-card"> ... </article>
block and paste it below the existing post. Change the title, category, paragraph,
image area and link. For a real image, replace the image-placeholder div with:
<div class="post-image"><img src="assets/your-image.jpg" alt="Description"
style="width:100%;height:100%;object-fit:cover"></div>
Put your image inside the assets folder.

NOTE:
This is a static website. Blog posts are added by editing HTML and uploading changes;
there is no admin dashboard or database.
