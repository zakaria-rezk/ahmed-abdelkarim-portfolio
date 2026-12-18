# Ahmed Abdelkarim Fadel — portfolio

A static Next.js site for Ahmed Abdelkarim Fadel, system administrator.
Dark operations-console aesthetic: one accent, mono only where a machine speaks,
and a hand-drawn SVG topology of the environment he actually administers.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into out/
```

## Structure

```
app/
  layout.jsx      metadata, JSON-LD, self-hosted fonts
  page.jsx        all copy and section structure
  globals.css     the design system
  icon.svg        favicon
components/
  Diagram.jsx     the topology, drawn twice (desktop + mobile) and revealed on scroll
  Reveal.jsx      scroll reveal, respects prefers-reduced-motion
  Clock.jsx       Cairo time in the header
public/
  cv/             the CV, served as a download
  og.png          social card
```

Every fact on the page comes from the CV. Nothing is invented.
Deployed on Vercel.
