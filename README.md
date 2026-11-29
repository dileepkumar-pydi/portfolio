# Dileep's portfolio

My Java backend portfolio, hosted at [dileepkumar-pydi.github.io/portfolio](https://dileepkumar-pydi.github.io/portfolio/).

Built with static HTML, CSS and vanilla JavaScript. No package install needed. Editable text lives in `content.json`; a small Python script writes the finished HTML, so visitors can read the page without JavaScript.

## Run locally

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000).

## Make changes

Edit `content.json` to change the home page text and contact links. Fields are grouped by section in page order. Use `**bold text**` for emphasis; regular text is escaped safely.

After editing, run:

```sh
python3 build.py
```

Refresh the local preview, then commit both `content.json` and the updated `index.html`. GitHub Pages serves that HTML directly; it needs no Python or browser-side content fetching.

- `content.json`: home page copy, navigation labels, skill names and contact URLs.
- `index.template.html`: page structure and SEO metadata. Edit this for layout changes; keep the Person JSON-LD and social metadata in sync with career updates.
- `build.py`: renders the template using the content file with Python’s standard library.
- `index.html`: generated home page; edit the content file or template, then regenerate.
- `styles.css`: light palette, teal accents, layout and responsive styles.
- `app.js`: active navigation state.
- `theme.js`: sun/moon toggle and saved light/dark preference, shared with the HTML resume. Light is the default.
- `motion.js`: optional scroll reveals. Reduced-motion preferences disable animations.
- `assets/icons/`: local technology icons from [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0), with its license included.
- `sitemap.xml` and `robots.txt`: discovery metadata for the GitHub Pages URL.

Professional work is summarized in the experience timeline. Professional projects have short technical summaries; only the personal open-source library has a public project link. Private source, endpoints and internal infrastructure are not published here. Maven Central is a text link.

## Included assets

The resume page’s Download PDF button uses `assets/Pydi_Dileep_Kumar_Resume.pdf`. Replace that file to update the resume. The social preview image is `assets/og-image.png`; Open Graph, Twitter and Person JSON-LD reference its absolute GitHub Pages URL.

The home page follows a short reading order: About, Skills, Education, Experience, Projects and Achievements. Full work details remain in the HTML resume.

Email, LinkedIn and GitHub links work without JavaScript. Scroll reveals take 220ms and respect reduced-motion preferences. Navigation highlights the section in view.

No phone number appears in the page text. The supplied resume PDF is available as a download.

## Check changes

```sh
curl -s http://localhost:8000/ | grep -i 'Spring Boot'
npx html-validate index.html
npx lighthouse http://localhost:8000 --only-categories=performance,accessibility,seo,best-practices
```

These are optional development tools, not site dependencies. The site has no third-party scripts or trackers.

## Publish with GitHub Pages

1. Commit your changes and push the `portfolio-reference` branch.
2. Review and merge it into `main`.
3. In **Settings → Pages**, use **Deploy from a branch**, `main`, and `/(root)`.
4. Wait for the Pages deployment to finish, then open the live URL above. Keep HTTPS enforced.

Keep `robots.txt` in the repository for Pages to serve under `/portfolio/robots.txt`. Crawlers normally look for robots rules at the domain root; if you maintain `dileepkumar-pydi.github.io`, add the sitemap URL to its root `robots.txt` too.

## Resume page

`resume/index.html` opens directly to a readable HTML resume: name, role, career highlights, experience, then the full supporting details. The original PDF is available from the sticky toolbar and an optional native disclosure at the bottom. Edit that page when you replace the PDF. Its styles are in `resume/resume.css`, with the shared theme loaded from `styles.css`.

Preview it at `/resume/` while serving the repository root. Navigation, downloads, the stylesheet and image paths are relative so the page also works under `/portfolio/resume/`. The canonical uses the full public URL because Lighthouse requires an absolute canonical for its SEO check. OG asset paths remain relative as requested; some social preview clients may require an absolute OG image URL.

The resume toolbar shows the editorial update date, November 2026. Update that note when the resume changes. The PDF's phone number is not repeated in the HTML text version.

## Visual direction

The `portfolio-reference` version takes layout inspiration from [Amrita Shrivastava's portfolio](https://amrxtaa.github.io/): a centered name-led hero, circular social links, light backgrounds, teal accents and spacious sections. All content, links and project details are Dileep's. Fonts remain local system fonts; no third-party styles, scripts or trackers are loaded.

The home page leaves out metric dashboards, architecture diagrams and repeated calls to action. Experience highlights ownership and outcomes, education keeps dates and grade together, and project summaries describe the backend work without long case studies. The Resume navigation link opens the PDF directly in the same tab. The HTML resume remains available at `/resume/`. Earlier designs remain in Git history.

Education uses a date badge beside its degree card. Projects use rounded cards with plain source links, and achievements use a two-column grid with category icons. The navigation also handles the page bottom so the last section stays highlighted even when it cannot scroll up to the header.
