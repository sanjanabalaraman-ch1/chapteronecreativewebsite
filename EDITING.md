# How to edit your website

Your site is a handful of files. These are the ones you will meet:

- `index.html`: all the **words** and structure of the home page
- `blog/index.html`: the blog page (most of it writes itself, see below)
- `styles.css`: the **colors, fonts, and layout** (you normally won't touch this)
- `assets/`: your **photos and images**
- `scripts/`: three small helpers that write parts of the pages for you
- `llms.txt`: a short summary of the site for AI tools

You can edit everything from your web browser on GitHub. There is no software to install.
The site usually updates itself a minute or two after you save.

---

## Changing text (the most common edit)

1. On GitHub, open the file `index.html`.
2. Click the **pencil icon ✏️** (top right of the file) to edit.
3. Click once anywhere in the text, then press Ctrl-F (Cmd-F on a Mac) and search
   for the words you want to change. The table further down tells you what to search for.
4. Type your new words **in place of the old ones**.
5. Click the green **Commit changes** button, then **Commit changes** again in the
   box that pops up. Leave "Commit directly to the main branch" selected.

That's it. Your site updates on its own.

(GitHub moves its buttons around from time to time. If something looks a little
different from these steps, look for the same words: the pencil, then "Commit changes".)

### The one rule: only change words, never the tags

Text is wrapped in `<tags>` that control how it looks. Change what's **between**
the tags, not the tags themselves.

✅ Safe: change only the words.

    <p class="pk-who">Your leaders, sounding like themselves.</p>
                      ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^  ← change this part

    <p class="pk-who">Your founders, in their own words.</p>   ← like this

❌ Don't touch the parts in angle brackets like `<p class="pk-who">` or `</p>`.

Three more things you will run into:

- **The rose-colored words in a headline** sit inside their own small tag. In
  `Two ways to work <span class="c-rose">together.</span>` the word "together." is
  the rose one. Change the words on either side of the tag and leave the tag where it is.
- **Codes that start with `&` and end with `;`** are special characters. `&amp;`
  shows as &, `&ldquo;` and `&rdquo;` show as opening and closing quote marks,
  `&copy;` shows as ©. Leave them as they are. To add a new &, type `&amp;`.
- **Some lines are very long** because they hold the drawing of an icon (a run of
  code that starts with `<svg`). Skip past it. Your words are usually at the end of the line.

If you ever delete a bracket by accident, don't panic. Click "Cancel changes"
instead of committing, and nothing changes. GitHub also keeps every old version,
so a broken edit can always be undone.

---

## Where to find each piece of text

Search inside `index.html` for these to jump to the right spot. Each phrase
appears in one place only, unless the table says otherwise.

### Top of the page (Ch. 00)

| You want to edit…                                 | Search for…                   |
|---------------------------------------------------|-------------------------------|
| The big headline                                  | `for your website`            |
| The paragraph under the headline                  | `have to guess`               |
| The button                                        | `See how I work`              |
| The Before and After picture beside the headline  | `story-card`                  |
| The "Who this is for" label                       | `Who this is for`             |
| The first "who" line (founders)                   | `Founder-led and moving fast` |
| The second "who" line (marketing teams)           | `no one owns this`            |
| The closing line of that strip                    | `Either way, if content`      |

The small label above the headline ("Narrative-led content consultancy") is on the
line just above the headline.

The Before and After picture: the `story-card` line holds a one-sentence
description for people who use a screen reader. The words you can see (the file
names, the two notes, "Product messaging", "Homepage" and so on) are in the lines
just below it. If you change the Before or After note, change it in both places.

### Prologue

| You want to edit…                            | Search for…               |
|----------------------------------------------|---------------------------|
| The headline                                 | `When everyone can build` |
| The first paragraph                          | `Anyone can build`        |
| The last line ("That's where we start.")     | `where we start`          |

The paragraphs in between sit between those two.

### Ch. 01, The approach

| You want to edit…                   | Search for…                  |
|-------------------------------------|------------------------------|
| The headline                        | `Fix it`                     |
| The paragraph beside the headline   | `Three things tend to break` |
| Column 01, The story                | `lost in translation`        |
| Column 02, The upkeep               | `telling their own version`  |
| Column 03, The telling              | `go quiet for weeks`         |

Each search lands on the column's problem sentence. The column's name is one
line above it. The small label ("Where to start") and the fix ("Get the story
right.") are the two lines below it.

### Ch. 02, What I do

| You want to edit…                               | Search for…                   |
|-------------------------------------------------|-------------------------------|
| The headline                                    | `Two ways to work`            |
| The paragraph beside the headline               | `Both are ongoing`            |
| Card 01, Narrative strategy & direction         | `the system that keeps it`    |
| Card 02, Leadership content                     | `sounding like themselves`    |
| The small line at the bottom of card 01         | `upkeep ongoing after`        |
| The small line at the bottom of card 02         | `from three months`           |
| The Add-ons panel                               | `Applicable to both packages` |

For the two cards, the search lands on the line right under the card's name. The
name is one line above. The description and the bullet points follow below. Each
bullet is one long line that starts with `<li>`, and its words are at the very end.
The Add-ons list works the same way, just below the sentence you searched for.

If you rename a service, the name appears in more than one place. See "When a
name or your contact details change" further down.

### Ch. 03, Why me

| You want to edit…                               | Search for…                       |
|-------------------------------------------------|-----------------------------------|
| The headline                                    | `gets finished`                   |
| The opening paragraph                           | `Plenty of people can write well` |
| The two numbers under your photo                | `15 yrs` and `8 yrs`              |
| The caption on your photo (name and role)       | `portrait-cap`                    |
| Claim 01                                        | `from the inside, for 15 years`   |
| Claim 02                                        | `up to speed fast`                |
| Claim 03                                        | `I finish.`                       |
| The unnumbered line under the three claims      | `fun fact`                        |
| The title above the testimonials                | `From the people`                 |
| Crayon Data panel, Suresh's quote               | `biggest measure of success`      |
| Crayon Data panel, Tejeswini's quote            | `disparate thinking`              |
| Manager card, Prakash                           | `no one owned the story`          |
| Manager card, Manisha                           | `employee #11`                    |
| Manager card, Pranay                            | `easiest promotion decisions`     |

For each claim, the search lands on the claim itself and the paragraph is on the next line.

For each testimonial, the person's name and job title are a few lines below the
quote, on the line that starts with `<figcaption>`. On the three Manager cards,
the word "Manager" is at the end of the line two lines above the quote. The
quotes are other people's words, so only change one if that person has agreed to
the new wording.

### Ch. 04, What changes

| You want to edit…                   | Search for…                |
|-------------------------------------|----------------------------|
| The headline                        | `What should be different` |
| The paragraph beside the headline   | `point at`                 |
| Card 01                             | `convert better`           |
| Card 02                             | `not just impressions`     |
| Card 03                             | `Less effort on outbound`  |

Each card search lands on the card's title. Its sentence is on the next line.

### Ch. 05, FAQ

| You want to edit…                   | Search for…                                               |
|-------------------------------------|-----------------------------------------------------------|
| The headline                        | `Questions I get on`                                      |
| A question or its answer            | `faq-q` (eight matches, one per question, in page order)  |

Each question is on a line that starts with `<summary>`. Its answer is on the
next line, which starts with `<div class="faq-a">`.

Search for `faq-q` and not for the question's own words. Near the top of the file
there is a second copy of every question and answer that a script writes for
Google (more on that in the next section). `faq-q` takes you to the real ones.

To add a question, copy one whole block, from `<details class="faq-item">` down to
`</details>` (four lines), paste it where you want it, and change the words. To
remove a question, delete those same four lines. The very first question has one
extra word in its first line, `open`, which makes it start unfolded. Copy any
other question so the new one starts folded.

---

## Parts of the site that write themselves

A few parts of the pages are written by the small helpers in the `scripts/`
folder. If you change these parts by hand, your change is wiped the next time the
helper runs. You can spot them by the marker lines around them, which look like
`<!--NAV:START-->` and `<!--NAV:END-->`.

The helpers run as a GitHub Action called **Refresh blog posts**. It runs by
itself every 6 hours. To run it right away:

1. On GitHub, click the **Actions** tab.
2. Click **Refresh blog posts** in the list on the left.
3. Click **Run workflow**, then the green **Run workflow** button.

When it changes something, it saves the change under the name "chore: refresh
blog posts + sync site chrome". Seeing that in your history is normal.

### The menu and the footer

The menu at the top and the footer at the bottom are the same on the home page
and the blog page. They are written into both `index.html` and `blog/index.html`
by `scripts/chrome.mjs`:

- the menu sits between `<!--NAV:START-->` and `<!--NAV:END-->`
- the footer sits between `<!--FOOTER:START-->` and `<!--FOOTER:END-->`

To change them, edit `scripts/chrome.mjs`, not the pages. Open that file, click
the pencil, and search for:

| You want to edit…                           | Search for… (inside `scripts/chrome.mjs`)     |
|---------------------------------------------|-----------------------------------------------|
| The menu links                              | `nav-links` (the links are the lines below)   |
| The "Get in touch" button                   | `Get in touch`                                |
| The sentence under the logo in the footer   | `footer-tag`                                  |
| The list of pages in the footer             | `<h4>Pages`                                   |
| Your email address                          | `sanjana@chapteronecreative.io` (three times) |
| Your LinkedIn link                          | `linkedin.com`                                |
| The copyright year                          | `&copy;`                                      |
| The closing "Story first."                  | `Story first`                                 |

The same rule applies: change the words, leave the tags. After you commit, the
pages don't change yet. Run **Refresh blog posts** (steps above) or wait for its
next run, and it copies your change into both pages.

### The FAQ copy for Google

In the top part of `index.html` (the part called the `<head>`), between
`<!--FAQ-SCHEMA:START-->` and `<!--FAQ-SCHEMA:END-->`, there is a copy of your
FAQ in a format that Google and other search tools read. `scripts/faq-schema.mjs`
writes it from the FAQ that visitors see.

So edit the visible FAQ only (search for `faq-q`). The copy catches up the next
time **Refresh blog posts** runs.

### The blog post cards

On the blog page, the post cards and the little post count ("Six posts") come
from your Substack. `scripts/build-blog.mjs` reads your Substack feed and writes
them into `blog/index.html`:

- the cards sit between `<!--POSTS:START-->` and `<!--POSTS:END-->`
- the count sits between `<!--COUNT:START-->` and `<!--COUNT:END-->`

Don't edit these by hand. To change what a card says, change the post on
Substack (its title, its first tag, its opening lines). A new post shows up by
itself after the next run. The page shows your newest six posts.

The rest of the blog page is yours to edit in `blog/index.html`, the usual way:

| You want to edit…                        | Search for… (inside `blog/index.html`) |
|------------------------------------------|----------------------------------------|
| The blog headline                        | `Turn the pages`                       |
| The paragraph beside it                  | `Notes on narratives`                  |
| The line above the subscribe box         | `sub-label`                            |

### One file that does not write itself: `llms.txt`

`llms.txt` is a plain summary of the site for AI tools (the assistants people ask
"who does narrative work for B2B companies?"). Nothing updates it for you. When
you change your services, your add-ons or your contact details on the site, open
`llms.txt` and make the same change there.

It has no tags, only plain sentences. Keep the `#`, `>` and `-` at the start of
lines, and the `[words](link)` shape of the links.

### When a name or your contact details change

Some facts live in more than one place. If you change one, search for the old
wording in each of these:

- **Your email address**: `scripts/chrome.mjs` (menu and footer), `index.html`
  (the two service cards and one line near the top), and `llms.txt`.
- **The name of a service**: its card in Ch. 02, the FAQ answers that mention it,
  the email subject on the card's link (it looks like `subject=Leadership%20content`,
  where `%20` stands for a space), and `llms.txt`.
- **The add-ons**: the Add-ons panel in Ch. 02 and `llms.txt`.

---

## House rules for the words

These apply to every edit, on any page:

- **Write as "I".** When you speak as Sanjana, it is "I", "me" and "my". Never
  use "we" or "our" to mean ChapterOne Creative. (The page does say "we" in a few
  places to mean you and the client together, as in "That's where we start.")
- **No em dashes** (the long dash) anywhere. Use a comma, a colon, a full stop
  or brackets instead.
- **No exclamation marks.**

---

## Swapping a photo

Your images live in the `assets/` folder. This is what each one does today:

| File                    | Where it shows                                                              |
|-------------------------|-----------------------------------------------------------------------------|
| `sanjana-hero.jpg`      | Your portrait in Ch. 03, Why me (despite the name, it is not at the top)    |
| `crayon-data-logo.png`  | The Crayon Data logo on the client panel in Ch. 03                          |
| `social-share.png`      | The preview picture when someone shares your link on LinkedIn, WhatsApp or Slack |
| `favicon.svg`           | The tiny icon in the browser tab                                            |
| `sanjana-about.jpg`     | Nowhere. It is in the folder, but no page uses it right now                 |

Easiest way to replace one **without renaming anything**:

1. Give your new image the exact same filename as the one it replaces (for
   example `sanjana-hero.jpg`).
2. On GitHub, go into the `assets/` folder and click **Add file → Upload files**.
3. Upload the new image and commit. GitHub swaps it in for the old one.

If you still see the old image afterwards, give it a few minutes and refresh the page.

Things worth knowing:

- **Your portrait** is shown in an upright frame with a rounded top, and the page
  trims the photo to fit. An upright photo of about 900 by 1200 pixels works well
  (that is what the current one is). Leave a little room above your head.
- **Keep photos reasonably small.** Under about 1 MB is plenty. Huge phone photos
  (3 to 5 MB) slow the page down. If you're not sure how to resize one, ask
  Claude Code and it will shrink it for you.
- **The logo** has its size written into the page (600 wide, 155 tall). A new
  logo with a different shape needs those two numbers changed too. Search for
  `client-logo` in `index.html`, or ask Claude Code.
- **The sharing picture** is 1200 by 630 pixels. Sites like LinkedIn remember
  the old picture for a while. To nudge them, search for `social-share.png?v=`
  in `index.html` (three places) and in `blog/index.html` (two places) and raise
  the number after `v=` by one in each.

---

## When you want a real design change

For anything beyond text and photos (new sections, colors, layout, a fresh look),
open this project in **Claude Code** and describe what you want. It edits the
design files directly. Your content stays exactly as you left it.

One thing to check after any change to `styles.css`: both pages load it with a
version number, which looks like `styles.css?v=15`. Search for `styles.css?v=`
in `index.html` and in `blog/index.html` and raise the number by one, the same in
both. Without that, visitors can keep seeing the old look from their browser's
memory. The blog has its own small stylesheet too. If `blog/blog.css` changes,
do the same for `blog.css?v=` in `blog/index.html`.

Claude Code normally does this for you. It is still worth asking "did you bump
the stylesheet version?" before you finish.
