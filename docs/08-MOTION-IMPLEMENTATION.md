# MOTION IMPLEMENTATION — COMPACT MECHANISM LIST

Authority: docs/05-REFERENCE-MOTION-MAP.md
Status: APPROVED & TESTED

---

## 1. Top Navigation & Sticky Header Transformation
- **Target:** `header.site-header`
- **Trigger:** Window scroll `scrollY > 40px` (passive scroll listener with RAF throttle).
- **Mechanism:** Toggles `.is-scrolled` applying `background-color: rgba(13, 13, 13, 0.92)`, `backdrop-filter: blur(12px)`, `-webkit-backdrop-filter: blur(12px)`, height compression to `44px`, and lower border in `rgba(212, 178, 123, 0.15)` via `250ms ease` transition.

## 2. Continuous Hero Marquee Band
- **Target:** `div.marquee-track`
- **Trigger:** Continuous execution on load.
- **Mechanism:** CSS keyframes `marquee-infinite` cycling horizontal translation `translate3d(-50%, 0, 0)` over `30s linear infinite`. Hover states pause cleanly without layout shifts (`animation-play-state: paused`).

## 3. Hero Gastronomic Stage Entrance & Parallax Float
- **Target:** `#hero-dish`, `.hero-parallax-bg`, `.parallax-img`
- **Trigger:** Viewport entry / initial load + interactive mousemove.
- **Mechanism:** 
  - Entrance reveal: `hero-dish-reveal` 800ms `cubic-bezier(0.16, 1, 0.3, 1)` scaling from `0.96` to `1.00` with opacity `0` to `1`.
  - Ambient breathing: `hero-dish-breathe` 6s `ease-in-out` alternate translating `translateY(-4px)` with scale `1.04`.
  - Interactive mouse parallax: Damped linear interpolation (lerp factor `0.08`) updating `translate3d` on mousemove over `.hero-frame`.

## 4. Interactive Specialty Menu Revealer (Cena 02)
- **Target:** `.menu-list-row`, `#menu-preview-img`, `#menu-preview-title`, `#menu-preview-desc`, `#menu-preview-tag`
- **Trigger:** Mouseenter, click, or focus on numbered rows `[ 01 ]` to `[ 05 ]`.
- **Mechanism:** Active row shifts `+8px` (`transform: translateX(8px)`) with gold border and surface highlight (`#221C18`). Preview image applies `.is-switching` class executing a `200ms` crossfade and subtle scale transition (`scale(1.02) -> scale(1.00)`). Fully mobile-compatible via tap.

## 5. CTA Micro-Interactions & Package Surface Elevation
- **Target:** `.package-card`, `.bento-card`, `.btn-package-action`, `.btn-arrow`, `.link-arrow`
- **Trigger:** Pointer hover / focus.
- **Mechanism:** 
  - Cards elevate surface to `#221C18`, border `rgba(212, 178, 123, 0.35)` with `translateY(-4px)` over `200ms ease`.
  - Diagonal action arrows (`.btn-arrow`, `.link-arrow`) translate `+3px` right and `-3px` up (`transform: translate(3px, -3px)`).

## 6. Footer Monumental Typography Parallax Scrub
- **Target:** `.footer-monumental-text` inside `.footer-frame`
- **Trigger:** Viewport scroll entry in lower third of page.
- **Mechanism:** Normalized scroll progress calculation in `requestAnimationFrame` applying real-time vertical displacement (`translate3d(0, Ypx, 0)` range 0 to 20px) creating monumental typography depth.

## 7. Performance & Reduced Motion Compliance
- **Zero Third-Party Animation Libraries:** 100% vanilla JavaScript and native CSS transitions.
- **No Layout Thrashing:** All transforms restricted to composite-only properties (`transform`, `opacity`).
- **Prefers-Reduced-Motion:** `@media (prefers-reduced-motion: reduce)` in CSS and `window.matchMedia` guards in JS disable all continuous animations, parallax calculations, and transitions.
