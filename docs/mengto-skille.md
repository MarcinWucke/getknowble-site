# Skille MengTo: jak dobierać

Repo github.com/MengTo/Skills ma ok. 277 skilli (folder `agent-skills/`). Nie instalujemy
wszystkich: Claude wczytuje opis każdego skilla, więc za dużo skilli = gorszy wybór.
PDF: „Use it for: one special effect. Pick the single skill you need.”

## W szablonie (zawsze)
no-ai-design-slop · audit-ai-design-slop · landing-page · build-awwwards-quality-sites ·
pricing-page · cinematic-scroll-storytelling · optimize-web-animations · beautiful-shadows ·
progressive-blur

## Per strona: jeden efekt, gdy jest potrzebny
W repo konkretnej strony:

    npx skills add MengTo/Skills --skill <nazwa>

Ustawienia: Project, Claude Code, Copy to all agents.

### Scroll i tekst
masked-reveal · staggered-word-reveal · scroll-scrubbed-word-reveal · horizontal-scroll-scenes ·
scroll-progress-timeline · scroll-scrubbed-visual-sequence · scroll-world-storytelling ·
paint-ink-on-scroll · cinematic-gsap-lenis-motion-system · marquee-loop

### Tła
atmosphere-background · background-grid-webgl · mesh-gradient-dark-blue-clean · dither-background ·
ambient-section-particles · light-threejs-backgrounds · threejs-landscape · 3d-sky-background ·
vantajs · unicorn-studio

### Kursor i hover
reveal-hover-effect · reveal-ink-on-hover · gradient-border-flashlight · pointer-trail-emitter ·
shaders-cursor-ripples · add-shader-cursor-trail · create-photo-grid-ripples · dither-ascii-ink-hover

### Szkło, ramki, detale
refract-liquid-glass · refract-rain-glass · glass-dark-ui · liquid-metal-border · css-border-gradient ·
css-alpha-masking · skeuomorphic-ui · gooey-blob-system · number-details · company-logos

### 3D
3d-feature-objects · globe-gl · globe-particles · hover-particle-dissolve · scroll-mesh-survey

### Gotowe style / układy (design system dla całej strony)
editorial-service-booking (salony, gabinety) · editorial-portfolio-chapters (studia, portfolio) ·
agency-grid-layout-minimal · nested-container-clean-agency · image-first-grid-layout ·
editorial-tech · framed-grid-layout · split-layout-technical · dither-laser-dark-mode

## Uwaga
Nie instaluj `publish-project-to-github` (pushuje prosto na `main`).
Pozostałe skille (gry, wideo, ilustracje, postacie) zwykle nie są potrzebne do stron.
