# Arjay Velasco — Personal IT & Technology Portfolio

A responsive, recruiter-focused personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**, designed for entry-level IT Support, Desktop Support, Helpdesk, IT Associate, and Technical Support roles.

## Quick Customization

All content, links, projects, certifications, and contact settings are centralized in [`src/data/portfolioData.js`](./src/data/portfolioData.js):

- **GitHub URL**: Set `profileData.githubUrl` when ready.
- **Resume PDF**: Replace `public/Arjay_Velasco_Resume.pdf` with your updated resume file (or change `profileData.resumeUrl`).
- **Projects**: Update `projectsData` to add `liveUrl`, `githubUrl`, screenshots in `public/previews/`, or video demonstrations in each project's `gallery` array.
  - Set `embedAllowed: false` on a project if its hosted URL blocks iframe embedding (`X-Frame-Options` / CSP) so visitors see a direct **Open Live Project** button.
  - Set `published: false` on any project you wish to hide temporarily.
- **Certifications**: Add certificate preview images (`previewImage`) or verification links (`credentialUrl`) in `certificationsData`.
- **Contact Form**: Optionally set `contactConfig.formEndpoint` (e.g., Formspree/Web3Forms) for direct POST submissions; otherwise, the form prepares a pre-filled email in the visitor's mail client.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Deployment

```bash
npm run build
```

The static production bundle is generated in `dist/` (configured with `base: './'` for root hosting on Vercel, Netlify, GitHub Pages, or subfolder hosting under XAMPP).
