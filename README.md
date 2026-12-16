# BlueThread

**AI tools & workflows that actually get work done.** Practical tutorials, copy-ready prompt guides, and honest comparisons of AI tools for specific jobs, creators, and small businesses.

The name comes from Numbers 15:38: a single cord of blue tied on each tassel, a small reminder woven into everyday life. Every guide here is meant to be one small, practical thread you can weave into your day.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: hero, workflows by audience, latest posts, prompt of the week, "pick the right tool" table, the BlueThread story, newsletter |
| `prompts.html` | Prompt library with audience filters, search, and copy buttons |
| `ai-inbox-routine.html` | Sample tutorial: the article template for future posts |
| `style.css` | All styles (deep navy, tekhelet blue `#2D5BFF`, cyan `#38D6FF`) |
| `main.js` | Workflows, posts and prompts data + all interactions |

## Adding content

- **New post card:** add an entry to `POSTS` in `main.js` (`type`, `aud`, `title`, `text`, `read`, `href`). Use `soon: true` for upcoming posts.
- **New article:** copy `ai-inbox-routine.html`, change the text, and point a `POSTS` entry at it.
- **New prompt:** add an entry to `PROMPTS` in `main.js`. Put blanks in `[square brackets]` and they are highlighted automatically.

## Run locally

Any static server works, for example:

```
python -m http.server 8000
```

## To do

- Connect the newsletter form to an email service (it only shows a thank-you message for now).
