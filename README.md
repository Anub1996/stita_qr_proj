# Smart Coastal Monitoring — digital poster

Website for the conference poster **"Smart Coastal Monitoring: Machine Learning for Polymer Identification and Characterisation of Discarded Fishing Nets"**, International Conference, Siksha 'O' Anusandhan University, Bhubaneswar, 2 December 2026.

Authors: Stitaprajnna Pattanayak, Dr. Alok Prasad Das, Prof. Shikha Singh — Department of Life Sciences, Rama Devi Women's University, Bhubaneswar.

## Pages

| Page | Link | QR |
|---|---|---|
| Overview | https://anub1996.github.io/stita_qr_proj/ | `qr/poster-qr.svg` |
| Dhamra (PE) | https://anub1996.github.io/stita_qr_proj/dhamra/ | `qr/dhamra.svg` |
| Paradip (PP) | https://anub1996.github.io/stita_qr_proj/paradip/ | `qr/paradip.svg` |
| Konark (nylon-6) | https://anub1996.github.io/stita_qr_proj/konark/ | `qr/konark.svg` |
| Balugaon (PE) | https://anub1996.github.io/stita_qr_proj/balugaon/ | `qr/balugaon.svg` |
| Rambha (PP/PE blend) | https://anub1996.github.io/stita_qr_proj/rambha/ | `qr/rambha.svg` |

Each site page has its field quadrat photos, that fragment's ATR-FTIR spectrum with band assignments, weathering indicators and SEM micrographs (with the Zeiss scale bar).

## Files

- `index.html`, `<site>/index.html` — static pages (no build step; served by GitHub Pages)
- `assets/css/site.css`, `assets/js/site.js` — styles and small vanilla JS (scroll reveal, card tilt, lightbox, poster zoom, copy link)
- `assets/img/sites/<site>/` — field photos, SEM micrographs and spectrum for each site
- `poster-preview.jpg`, `poster-full.jpg` — the printed poster
- `qr/` — QR codes (SVG for print, PNG for screens)
- `qr/cards/` — labelled QR card per site (`<site>-card.png`, 300 dpi) and all six on one A4 sheet (`all-sites-A4.pdf`)
