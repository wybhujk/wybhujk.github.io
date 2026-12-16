# Yanbin Wang's academic website

This is a static, multi-page academic website structured after Ruihan Wu's al-folio site. The text and media are Yanbin Wang's own. It works on GitHub Pages without a build step.

## Pages

- `index.html`: biography, selected research, teaching and leadership
- `projects/index.html`: selected projects and links to the individual pages in `projects/`
- `competition/index.html`: VEX U World Championship experience and code architecture
- `cv/index.html`: desktop PDF, mobile highlights and download link

## Media and future updates

- `assets/profile.jpg` is the supplied portrait. The crop is controlled by `.profile-photo` in `styles.css`.
- `assets/Yanbin_Wang_CV.pdf` is the two-page website edition. Keep `assets/Yanbin_Wang_PhD_CV.pdf` byte-identical so existing bookmarks keep working. Use only the public edition for both URLs.
- The Projects page uses selected images and G1 demonstration clips from the supplied research presentation. The racing photo (`assets/racing-simulator.webp`, face already pixelated, speech bubble illustrative) and the VEX field photo (`assets/vex-field-2026.webp`) are taken from the Sample of Work so readers recognize the same images. `assets/racing-concept.svg` is no longer used. All G1 videos are reconstruction or simulation and are labeled as such; no hardware footage is published. The G1 follow-up compares a reference clip with a simulated policy rollout.
- SafePi SO-101 numbers on the site follow the CV and SOP: 50/50 in five static layouts, and 7/20 completed with no collisions when an obstacle enters the path and keeps moving. `assets/safepi/so101-trials.csv` (earlier development runs) is no longer linked from the site. Keep the SO-101 and Panda studies separate.
- The SafePi Panda control diagram is rendered from [Mermaid source](assets/safepi/control-flow.mmd). After editing it, regenerate `assets/safepi/control-flow.svg` with `npx --yes --package=@mermaid-js/mermaid-cli@12.2.0 mmdc -i assets/safepi/control-flow.mmd -o assets/safepi/control-flow.svg -b transparent`.
- The Competition page uses optimized copies of the four supplied event images: robot, match, team, and results.
- Add publication entries only when a paper is publicly available and bibliographic details are confirmed.

## Local preview and publishing

Open `index.html` directly in a browser. Navigation, dark mode, project details, search, and PDF links work without a server.

To publish, push the files to the `main` branch of `wybhujk/wybhujk.github.io`, then select **Settings → Pages → Deploy from a branch → main → / (root)**. The public URL will be `https://wybhujk.github.io/`.
