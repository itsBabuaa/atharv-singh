# Atharv Singh portfolio

A static, multi-page portfolio for an AI engineer. The visual direction combines the supplied Aura references: dark editorial layouts, restrained violet light, technical interface details, rounded navigation, and modular project case studies.

The site uses plain HTML, CSS, and JavaScript. It has no framework, database, API key, or backend server.

## Pages

- `index.html`: introduction, career metrics, featured projects, capabilities, and contact
- `work.html`: DMI Finance and NTPC experience, education, achievements, and certifications
- `projects.html`: technical project case studies and additional GitHub projects
- `skills.html`: AI, retrieval, backend, voice, cloud, and delivery skills with applied evidence
- `assets/Atharv_Singh_Resume.pdf`: downloadable résumé used as the primary content source

## Preview locally

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Update content

Most copy and links live directly in the three HTML files. Shared visual rules are in `styles.css`, and navigation, reveal animations, pointer effects, and the current year are handled by `script.js`.

Before publishing, review the résumé dates and replace or remove any project metrics that are no longer current.

## Deploy

### Netlify

Import the repository and publish the repository root. `netlify.toml` already sets the publish directory and security headers. No build command is needed.

### Vercel

Import the repository, select **Other** as the framework preset, leave the build command empty, and use `.` as the output directory. `vercel.json` enables clean URLs and basic security headers.
