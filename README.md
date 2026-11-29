# Shaza Hennawi — Portfolio

A plain HTML/CSS/JS rebuild of the Framer site. There's no build step and no framework.

## Editing content (the 95% case)

Open **`js/content.js`**. That one file holds everything that changes often:

| What | Where in `content.js` |
|---|---|
| Email, CVs (PDFs in `assets/cv/`), social links | `SITE` |
| Living-room speech bubbles | `ROOM` |
| Featured projects | `PROJECTS` |
| Graphic & animation work | `GRAPHICS` |
| Skills, experience, tech stack, "Behind the Room" | `SKILLS`, `EXPERIENCE`, `TECH_STACK`, `BEHIND_THE_ROOM` |

**Add a project:** copy one `{ ... },` block in `PROJECTS`, paste it where you want it in the list, and change the text and images. Put new images in `assets/img/projects/`.

**Add a graphic or video:** add a line to `GRAPHICS`, for example:
```js
{ type: "image", src: "assets/img/graphics/my-poster.png", caption: "Poster for X" },
```

## Previewing locally

```bash
python -m http.server 8080
```
Then open http://localhost:8080. You can also just double-click `index.html`, but the music player works best over a server.

## Files

```
index.html             living room (day/night is one page now)
about.html             about me
projects.html          featured projects (cards built from content.js)
graphics.html          graphic & animation projects
researchpreneurs.html  case study
css/style.css          inner pages      css/room.css  living room
js/content.js          ← YOUR CONTENT   js/main.js    renders lists + contact form
js/room.js             living-room interactions
assets/img/room/       furniture layers (day + night versions)
```

The living room is a 1440×900 canvas. Every object is an `<img>` with `left/top/width` in `index.html`, so you move something by changing its numbers.

## Contact form

Right now, Submit opens the visitor's email app. To receive messages directly, create a free form at formspree.io and paste its URL into `SITE.formEndpoint`.

## Deploying (GitHub Pages)

Push this folder to the repo that serves shazahennawi.com. If you keep a `CNAME` file there, keep it.
