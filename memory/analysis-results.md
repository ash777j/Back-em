---
name: animation-system-analysis
description: Analysis of BACK'EM scroll animation system and identification of issues
metadata:
  type: project
---

## Analysis Overview

The BACK'EM website has a scroll animation system in `scroll-animations.js` that uses IntersectionObserver for entrance animations. The system is comprehensive but has one critical issue with dynamically added content.

### SELECTORS Object Coverage

The `SELECTORS` object in `scroll-animations.js` defines these categories:
- `headings`, `paragraphs`, `images`, `cards`, `buttons`, `formElements`, `railItems`
- Special elements: `heroTag`, `heroTitle`, `heroNote`, `heroActions`, `heroScroll`, `numbers`, `manifestoLine`, `manifestoBottom`, `footerGrid`, `footerLogo`, `footerCopyright`

### initElements() Coverage

All main sections are properly initialized:
- **photo-card**: `.photo-card` elements get `scroll-hidden` + parallax registration
- **brand-manifesto**: label, heading, lines, content children initialized
- **founding**: split stagger, numbers spans, last eyebrow
- **zone-teaser**: `.zone-teaser` children (eyebrow, h2, p, button)
- **community**: `.community` children + benefits articles with `--scroll-duration: 600ms`
- **voices**: `#voices` children + voices-rail articles with `--scroll-duration: 600ms`
- **gallery**: `#gallery` children + gallery-tile images for parallax
- **journal**: `#journal` children + journal-cover images for parallax
- **join**: `.join .split` left/right children staggered
- **footer**: `.editorial-footer` children staggered
- **beyond**: `.bgx-section, #beyond` + images for parallax
- **project**: `.project` + images for parallax

### Critical Issue: Dynamically Added Content

**The `.numbers` spans are NOT being initialized.**

- `index.html` has `<div class="numbers" aria-label="Twenty planned founding athlete places"></div>` (empty)
- `script.js` dynamically adds 20 `<span>` elements: `for(let i=1;i<=20;i++){const tile=document.createElement('span');tile.textContent=String(i).padStart(2,'0');numbers.append(tile);}`
- The `MutationObserver` in `scroll-animations.js` fires when these spans are added
- But `node.querySelectorAll(selectors)` on a `<span>` element returns nothing (spans don't match headings/paragraphs/images/cards/buttons/formElements/railItems)
- Result: the 20 number spans are never added to `animatedElements`, never get `scroll-hidden`, and never animate

### Hero Section Note

The hero `.hero-note` has specific CSS keyframe animations (logoEnter, athleteEnter, scrollBounce) defined in `index.html`'s inline `<style>` block. The `initElements()` function explicitly skips adding `scroll-hidden` to hero elements to avoid flash of invisibility and double animation. This is intentional and correct.

### Fix Required

Modify the `MutationObserver` in `scroll-animations.js` to also initialize elements that are children of already-animated containers (like the `.numbers` spans added by `script.js`).