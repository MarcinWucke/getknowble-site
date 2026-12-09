# Instalacja skilli

Instaluj dokładnie według PDF-a „9 Claude skills for websites”, w kolejności z PDF-a:
najpierw projektanci, potem animacje, na końcu biblioteka. Uruchamiaj komendy
w terminalu w katalogu głównym repo `web-starter`. Po instalacji zrestartuj Claude Code.

| # | Skill | Rola |
|---|-------|------|
| 1 | Frontend Design (anthropics/skills) | projektant |
| 2 | Taste (Leonxlnx/taste-skill) | projektant |
| 3 | Impeccable (pbakaus/impeccable) | projektant |
| 4 | UI UX Pro Max (nextlevelbuilder/ui-ux-pro-max-skill) | projektant |
| 5 | GSAP skills (greensock/gsap-skills) | animacje |
| 6 | Emil Kowalski's skills (emilkowalski/skills) | animacje |
| 7 | Three.js skills (cloudai-x/threejs-skills) | animacje |
| 8 | ThreeUI (@designcodeio/threeui) | biblioteka, instalowana w repo konkretnej strony (React) |
| 9 | Meng To's Skills (MengTo/Skills) | biblioteka |

Uwagi z przeglądu bezpieczeństwa (grudzień 2026):
- Impeccable ma domyślnie włączoną telemetrię; można ją wyłączyć: `npx impeccable telemetry off`.
- ThreeUI (`npm install`) dotyczy konkretnej strony w React, więc instaluj go w repo danej strony, a nie w szablonie.
- Odhaczaj tu, co już zainstalowane:

- [ ] 1 Frontend Design
- [ ] 2 Taste
- [ ] 3 Impeccable
- [ ] 4 UI UX Pro Max
- [ ] 5 GSAP skills
- [ ] 6 Emil Kowalski's skills
- [ ] 7 Three.js skills
- [ ] 8 ThreeUI
- [ ] 9 Meng To's Skills

## W repo getknowble-site

Skille nie są commitowane (repo jest publiczne). Na swoim komputerze skopiuj je
z lokalnej kopii `web-starter` (PowerShell, z katalogu `getknowble-site`):

```powershell
Copy-Item -Recurse -Force ..\web-starter\.claude\skills .\.claude\
```

Ścieżkę `..\web-starter` zmień, jeśli szablon leży gdzie indziej. Potem zrestartuj Claude Code
i raz uruchom `/impeccable init`.
