# Portfolio — Georgy Antony Pious

Single-page portfolio built with **Vite + React + Tailwind CSS + Framer Motion**.
Dark magazine-style theme, one long scrolling page with six sections and a
floating section-navigation menu with scroll-spy highlighting.

Extras: a canvas **pixel-trail cursor** (`PixelTrail`), an interactive **3D Spline
robot** in the About section (`@splinetool/react-spline`, code-split and only
loaded on large screens when scrolled near), **glowing cards** (`.glow-card` in
`index.css`), a **gradient footer** (`GradientFooter`), and **liquid buttons**
(`LiquidButton`). Section headings use **League Spartan**; the hero and footer
keep their own type.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Add your own files

Drop these into `public/` (served from the site root):

| File                       | Used by         | Notes                                            |
| -------------------------- | --------------- | ------------------------------------------------ |
| `photo.webp` / `photo.png` | Hero section    | Grayscale cutout portrait (transparent bg). WebP loads first, PNG is the fallback. Already included — replace both to change it. |
| `resume.pdf`               | Contact section | Linked from the **Download Resume** button. Add this yourself. |

## Structure

```
src/
  App.jsx                 # layout + wiring
  components/
    Hero.jsx              # Section 1
    About.jsx             # Section 2
    Projects.jsx          # Section 3
    Skills.jsx            # Section 4
    Certifications.jsx    # Section 5 (id="education")
    Contact.jsx           # Section 6
    TopNav.jsx            # slim top bar (md+), scroll-spy
    SectionNav.jsx        # floating expandable quick-nav, scroll-spy
    SectionHeading.jsx    # shared oversized "ghost" heading
    Reveal.jsx            # fade/slide-up on scroll
    HalftoneDots.jsx      # teal dot-circle decorative accent
  hooks/
    useScrollSpy.js       # tracks the in-view section
    useSmoothScroll.js    # smooth-scroll + hash update
  data/                   # content (sections, projects, skills, credentials)
```

Fonts (Anton, Playfair Display, Inter) load from Google Fonts in `index.html`.
