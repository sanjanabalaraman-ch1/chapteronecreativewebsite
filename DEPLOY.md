# How to publish your website (one-time setup)

**This is already done.** The site is live at chapteronecreative.io. GitHub Pages
publishes it from the `main` branch, and the domain is held in the `CNAME` file.
Keep this page as a record, in case the site ever has to be set up again from scratch.

You only do this **once**. After that, every edit you make (see `EDITING.md`)
publishes automatically.

---

## Step 1: Get the code onto GitHub

1. Create a free account at **github.com** if you don't have one.
2. Create a new **repository** (call it anything, e.g. `chapterone-site`).
   Set it to **Public**.
3. Upload everything in this project into it (drag-and-drop on GitHub works).
   All of it belongs to the site:
   - `index.html` and `styles.css` (the home page and its look)
   - the `blog/` folder (the blog page)
   - the `ds/` folder (shared colors and fonts)
   - the `assets/` folder (your photos, the logo, the sharing picture, the tab icon)
   - the `scripts/` and `.github/` folders (the helpers that keep the menu, the
     footer, the FAQ copy for Google and the blog cards up to date)
   - `CNAME`, `robots.txt`, `sitemap.xml` and `llms.txt` (small files for your
     domain, for search engines and for AI tools)
   - `EDITING.md` and `DEPLOY.md` (optional, just your guides)

---

## Step 2: Turn on GitHub Pages

1. In your repository, go to **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Pick branch **main** and folder **/ (root)**. Click **Save**.
4. Wait about a minute. GitHub shows a live link like
   `https://yourname.github.io/chapterone-site/`. Your site is live.

---

## Step 3: Connect your custom domain (chapteronecreative.io)

1. In **Settings → Pages → Custom domain**, type `chapteronecreative.io` and save.
   GitHub keeps the domain in a small file called `CNAME` at the top of the
   project. It holds one line, `chapteronecreative.io`. If you uploaded the file
   in Step 1 it is already there. Never delete or edit it, or the domain stops
   pointing at your site.
2. Go to wherever you bought the domain (your registrar) and add these DNS records:
   - Four **A records** for `@` pointing to GitHub's IPs:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME record** for `www` pointing to `yourname.github.io`
     (your GitHub username, then `.github.io`)
3. Back on GitHub, tick **Enforce HTTPS** once it becomes available
   (can take up to a few hours for the secure padlock to activate).

If the DNS step feels daunting, your domain registrar's support can add those
records for you in a couple of minutes. Give them the list above.

---

## Step 4: Let the blog refresh itself

The blog page fills its post cards from your Substack. A GitHub Action called
**Refresh blog posts** (the file `.github/workflows/blog.yml`) does this every
6 hours. It reads Substack through a free service called rss2json, and that
service needs a key:

1. Get a free API key from rss2json (rss2json.com).
2. In your repository, go to **Settings → Secrets and variables → Actions**.
3. Click **New repository secret**. Name it `RSS2JSON_KEY` and paste the key as the value.

Without the key the blog cards may stop updating. The rest of the site is not affected.

---

## Alternative hosts (also free)

If you'd rather use a nicer dashboard, **Cloudflare Pages** or **Netlify** both
connect to the same GitHub repo, deploy automatically, and handle the custom
domain + HTTPS for you. Any of the three works. GitHub Pages is just the
fewest moving parts.

---

## Updating after launch

Once this is set up, you never repeat it. To change the site, edit the files on
GitHub (see `EDITING.md`). It republishes on its own.
