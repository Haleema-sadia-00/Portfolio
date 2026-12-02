# Haleema Sadia — Portfolio

Static portfolio website for GitHub Pages, built with vanilla HTML, CSS and JavaScript. No build step and no backend.

## Files

- `index.html` — page structure and content
- `style.css` — design system (CSS variables), layout, 3D tilt styling and responsive rules
- `script.js` — mobile nav, scroll reveal, active-nav highlighting, image/video fallback, project-card tilt
- `hero3d.js` — Three.js hero scene (loaded as a module through a pinned CDN import map)
- `Haleema_Sadia_CV.pdf` — corrected one-page CV (downloadable from the hero and contact sections)
- `README.md` — this file

## Design palette

| Token | Hex | Use |
| --- | --- | --- |
| Ink navy | `#0B1F3A` | Headings, dark sections, brand |
| Teal | `#0E7C7B` | Accent highlights |
| Teal dark | `#0A5E5D` | Accessible teal text/links on light backgrounds |
| Amber | `#D69E2E` | Sparing accent (dark-section CTA, small highlights) |
| Background | `#F7F9FB` | Light neutral page background |
| Surface | `#FFFFFF` | Cards |
| Text | `#16283F` | Body text |
| Muted | `#46586B` | Secondary text |

## 3D frontend kit

- Three.js `0.160.0` is loaded from the jsDelivr CDN through a pinned import map in `index.html`; there is still no build step, so GitHub Pages can serve the site as-is.
- The hero scene is decorative: floating phone/card panels and soft particles in the navy/teal/amber palette, behind the profile photo card.
- Project cards use a gentle CSS/JS 3D tilt on hover.
- Accessibility and performance guards: `prefers-reduced-motion` disables the 3D animation and tilt, rendering pauses when the hero is off-screen or the tab is hidden, pixel ratio is capped, and a static navy/teal gradient fallback shows if WebGL or the CDN is unavailable.

## Assets checklist — images and video to send

Send new professional files with these exact names (case-sensitive), replacing the existing file at the same path. Keep each image under about 500 KB if possible.

| File to replace | What to send | Suggested size |
| --- | --- | --- |
| `profile.jpg` | Professional portrait for the hero card | Vertical 4:5, at least 1200 × 1500 px, JPG |
| `images/SmartAttendance.jpg` | Smart Attendance Tracker screenshot/mockup | 1600 × 1000 px, JPG |
| `images/proj-socialgram-1.jpg` | Social Media Platform screenshot | 1600 × 1000 px, JPG |
| `images/proj-myshop-1.jpg` | MyShop E-commerce screenshot | 1600 × 1000 px, JPG |
| `images/Laravel.png` | Laravel Task Manager screenshot | 1600 × 1000 px, PNG |
| `images/Weather.png` | Weather App screenshot | 1600 × 1000 px, PNG |
| `images/proj-medicine.jpg` | Medicine Reminder System screenshot | 1600 × 1000 px, JPG |
| `images/tapmate-poster.jpg` | Still poster frame for the TapMate demo video (new file) | 1600 × 900 px, JPG |
| `images/tapmate-demo-web.mp4` | TapMate screen recording of the current working flow, 20–40 seconds, no private notifications visible | 720p or higher, MP4 (H.264) |

If an image is missing, the layout falls back gracefully to a navy/teal gradient panel instead of a broken-image icon. If the TapMate video file is missing, its frame shows a placeholder message instead of a broken player.

## Contact

GitHub Pages is static hosting, so this site has no contact form and no backend. Contact is via email (haleema.sadia.contact@gmail.com), phone (0330 4131068), GitHub and LinkedIn links. If a form is wanted later, a form backend such as Formspree can be added without changing the rest of the site.

## Content honesty notes

- TapMate is described as **in progress / not published**. No live users, download numbers, "1000+ platforms", completed-product or production-deployment claims are made.
- A corrected CV (`Haleema_Sadia_CV.pdf`) is included and linked from the hero and contact sections. It carries no CGPA, no "1000+ platforms" claim, and describes TapMate as in progress / not published.
- Experience dates and project descriptions match the current portfolio content.

## Publishing (later)

When GitHub account access is sorted out, copy these six files (including `Haleema_Sadia_CV.pdf`) into the existing Portfolio repository (keeping the `images/` folder and `profile.jpg` in place), commit, and GitHub Pages will serve the updated site. Nothing has been pushed yet.
