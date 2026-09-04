Files served from the site root:

1. photo.webp / photo.png  -> Hero portrait (grayscale, cutout, arms crossed).
                              photo.webp (~130 KB) is used first, photo.png is the fallback.
                              To change it: replace BOTH files (same transparent-background cutout,
                              ~1000x1300, portrait). Delete one and the <picture> tag still works
                              with whichever remains.
2. resume.pdf              -> add this yourself. The "Download Resume" button links to /resume.pdf.
