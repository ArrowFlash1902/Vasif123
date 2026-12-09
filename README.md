# Vasif Elshan Bananyarski — Portfolio

A lightweight, responsive portfolio built with plain HTML, CSS, and JavaScript. No build step or package installation is required.

## Pages

- `index.html` — introduction and academic milestones
- `about.html` — study and profile details
- `projects.html` — project cards and an interactive reaction-time test

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server. The Google Fonts stylesheet is optional; the site falls back to system sans-serif fonts if offline.

## Personalize

Replace `assets/profile.jpg` with a profile photo. Update the page content and social links in the HTML files as needed.

The theme preference is stored in browser `localStorage`. The contact form submits asynchronously to FormSubmit; FormSubmit may require confirming its activation email the first time the endpoint is used. Because this is a static site, the recipient address is present in the client-side request URL and cannot be treated as secret from source inspection.

## Files

```text
index.html
about.html
projects.html
css/style.css
js/main.js
js/game.js
assets/profile.jpg
```
