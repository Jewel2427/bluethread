# BlueThread Studio

Live: https://bluethread-studio.vercel.app

**AI tools & workflows that actually get work done.** Practical tutorials, step-by-step workflows, and honest comparisons of AI tools for specific jobs, creators, and small businesses.

The name comes from Numbers 15:38: a single cord of blue tied on each tassel, a small reminder woven into everyday life. Every guide here is meant to be one small, practical thread you can weave into your day.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home (landing): hero, workflows by audience, the 4 resource types, latest 3 posts, About teaser |
| `resources.html` | Resources: every post with filters for Blog, Tutorials, How-to guides, Case studies (link straight to one with `resources.html#blog`, `#tutorial`, `#howto`, `#case`), plus the pick-the-right-tool guide |
| `about.html` | About: the BlueThread Studio story and contact |
| `ai-inbox-routine.html` | Sample tutorial: the article template for future posts |
| `style.css` | All styles (deep navy, tekhelet blue `#2D5BFF`, cyan `#38D6FF`) |
| `main.js` | Workflows and posts data + all interactions |

## Adding content

- **New post card:** add an entry to `POSTS` in `main.js` (`type` = blog, tutorial, howto or case; `aud`, `title`, `text`, `read`, `href`). Put new posts at the top: Home shows the first 3. Also add the page to `sitemap.xml`. Use `soon: true` for upcoming posts.
- **New article:** copy `ai-inbox-routine.html`, change the text, and point a `POSTS` entry at it.

## Run locally

Any static server works, for example:

```
python -m http.server 8000
```

## To do

- Add a newsletter later (removed for now; the form code in main.js is unused until then).
