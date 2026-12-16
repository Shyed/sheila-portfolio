# Sheila Demonteverde’s software engineering portfolio

[Visit the portfolio](https://shyed.github.io/sheila-portfolio/) · [See the projects](https://shyed.github.io/sheila-portfolio/projects.html) · [Read the résumé](https://shyed.github.io/sheila-portfolio/resume.html)

This is a static GitHub Pages site built with HTML, CSS and JavaScript. Open `index.html` directly or run `python -m http.server 8000 --bind 127.0.0.1` in the project folder and visit http://127.0.0.1:8000/.

## Project demos

- [ABET Assessment Portal](https://shyed.github.io/sheila-portfolio/abet.html) is a guided recording of a team capstone using mock data. The video includes prompts. The page provides a timed transcript and links to each of four roles.

- [Job Tracker](demos/job-tracker.html) runs entirely in the browser. It starts with fictional job applications. The signed-in product is developed in [Shyed/job-tracker](https://github.com/Shyed/job-tracker).
- [AI Chat](demos/ai-chat.html) offers three prewritten conversations. It makes no AI provider requests. The frontend and backend are in [Shyed/ai-chat-app](https://github.com/Shyed/ai-chat-app).
- [InventoryTool](videos/InventoryTool%20GUI%20Demo.mp4) is a recorded walkthrough of the C# team project.

## Updating the portfolio

Edit the seven HTML pages directly. They share `css-style.css` and `js-script.js`. Keep the navigation and footer consistent on all pages. The résumé has an HTML version and a PDF for downloading.

To refresh either standalone demo, build from its source repo with no credentials. For Job Tracker, run `npm ci` and `npm run build:demo` and copy `dist/demo.html` to `demos/job-tracker.html`. For AI Chat, run `npm ci` and `npm run build:preview` in `client` and copy `dist/preview.html` to `demos/ai-chat.html`.

Run `python tests/check_site.py` to check navigation, relative links, media files and résumé consistency before publishing.
