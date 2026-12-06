# GSAP/ScrollTrigger Upgrade Plan for BACK'EM

## Overview
Upgrade the animation system from IntersectionObserver-based approach to GSAP with ScrollTrigger, preserving 100% of existing website design, content, and layout. ONLY animations, transitions, and interactive behavior may change.

## Constraints (Non-Negotiable)
- No changes to design, theme, color palette, typography, fonts
- No changes to text, images, content, sections, layouts, spacing
- No changes to overall brand identity
- MUST respect prefers-reduced-motion accessibility
- Animation style must match website_animations.mp4 reference

## Current State Analysis

### scroll-animations.js (~866 lines)
- ** Already has GSAP for parallax only** (gsap.to for parallax y-position on scroll)
- **IntersectionObserver-based enter/exit animations** using CSS keyframes
- CSS classes: scroll-hidden, scroll-entering, scroll-visible, scroll-exiting
- CSS keyframes: scrollEnter, scrollExit, staggerEnter*, staggerEnterLeft, staggerEnterRight, staggerEnterUp, staggerEnterCenter, scrollEnterScale
- Stagger configurations for various sections
- Parallax handling via CSS translate + GSAP gsap.to
- MutationObserver for dynamic content
- prefers-reduced-motion media query handling in CSS

### index.html
- 1876 lines with hero, photo-navigation, brand-manifesto, founding, zone-teaser, unseen, community, voices, gallery, journal, join, footer sections
- Inline hero animation styles (logoEnter, athleteEnter, scrollBounce keyframes)
- Announcement bar styling
- Multiple deferred scripts loaded

### style.css (~306 lines)
- Base layout, editorial sections
- HERO UPGRADE keyframes: backemLogoEnter, backemAthleteEnter, backemScroll
- Animated brand-marquee (backemMarquee)
- prefers-reduced-motion blocks
- Mobile responsive

### typography.css (~490 lines)
- Space Grotesk/Manrope font system
- !important rules for brand logo and section titles

### Other JS files (script.js, athletes.js, etc.)
- script.js: .numbers tiles generation, registration demo, rail scrolling, dialog opening
- athletes.js: 20-athlete IIFE, carousel, profile modal, tabs, injected styles with hover scale and reduced-motion handling

## Upgrade Strategy

### Phase 1: index.html Changes
1. Add GSAP Core CDN: `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>`
2. Add ScrollTrigger plugin CDN: `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>`
3. Register ScrollTrigger: `gsap.registerPlugin(ScrollTrigger)`
4. Keep all existing script src attributes unchanged
5. Add reduced-motion check inline or via matchMedia

### Phase 2: scroll-animations.js Rewrite
Replace the entire animation system with GSAP/ScrollTrigger-based approach:

#### Key Changes:
1. **Remove IntersectionObserver** - Use ScrollTrigger.scrollerProxy and ScrollTrigger.create() instead
2. **Convert CSS keyframe animations to GSAP timelines/tweens**
3. **Convert stagger animations to GSAP.stagger.from/to**
4. **Preserve exit animations** via ScrollTrigger's onLeave/onLeaveBack
5. **Keep all CSS classes** (scroll-hidden, scroll-entering, scroll-visible, scroll-exiting) for backward compatibility OR convert entirely to GSAP
6. **preserves-reduced-motion** via ScrollTrigger's enable/disable or media query checking
7. **Parallax** already uses GSAP - keep and enhance
8. **MutationObserver** kept for dynamic content detection, but animation init changes

#### Animation Conversion Matrix:
- **scrollEnter** (fade up 40px) → GSAP.fromTo with y:40px → 0, opacity:0 → 1
- **scrollExit** (fade out up 40px) → GSAP.to with opacity:0, y:-40px, triggered onLeaveBack
- **staggerEnter** variations → GSAP.stagger.from/to
- **hero tag enter** → GSAP.from to tag with translateY(-30px) → 0
- **hero h1 enter** → GSAP.from to h1 with translateY(50px) → 0
- **photo card scale** → GSAP.from to scale(0.96) → 1
- **gallery tile scale** → GSAP.from to scale(0.95) → 1
- **benefits stagger left** → GSAP.stagger.from with translateX(-30px) → 0
- **voices stagger** → GSAP.stagger.from with translateX (±30px) → 0
- **journal cover scale** → GSAP.from to scale(0.94) → 1
- **numbers stagger scale** → GSAP.stagger.from with scale(0.5) → 1
- **footer stagger up** → GSAP.stagger.from with translateY(30px) → 0
- **marquee** → stays as CSS keyframe (backemMarquee) - only animation that should remain CSS

#### ScrollTrigger Configuration:
- Each animated element gets a ScrollTrigger with:
  - trigger: the element itself
  - start: "top 85%" or similar (tuned per section)
  - end: "bottom 20%" or similar
  - toggleActions: "play reverse complete reset" for enter/exit on scroll direction
  - onEnter/onEnterBack/onLeave/onLeaveBack for animation control
  - anticipate: 100px for smooth start

#### Reduced Motion Handling:
- Check `window.matchMedia('(prefers-reduced-motion: reduce)').matches`
- If true: skip all GSAP animations, set elements directly to visible state
- Apply `animation: none` and `transform: none` via CSS media query (already in style.css)
- Or disable specific ScrollTriggers

#### GSAP Timeline Approach (alternative to individual ScrollTriggers):
- Create master timeline with all animations
- Pin/scroll-triggers control the timeline progress
- More performant but less per-element control

## Files to Modify

### 1. index.html
- Add GSAP and ScrollTrigger scripts after meta tags, before other scripts
- Add prefers-reduction motion check
- No other HTML structural changes

### 2. scroll-animations.js (complete rewrite)
- Remove the entire IIFE and rebuild with GSAP/ScrollTrigger
- Keep CONFIG object but adapt for GSAP
- Keep CLASSES object but adapt (or remove if going full GSAP)
- Keep SELECTORS object
- Rewrite initElements() to add data-attributes instead of CSS classes for GSAP targetting
- Replace enterObserver with ScrollTrigger.create() calls
- Keep handleParallax() and enhance it
- Keep injectStyles() but update keyframes or convert to GSAP
- Keep MutationObserver for dynamic content
- Keep window.BackemScrollAnimations export for debugging

### 3. style.css
- May need minor adjustments for GSAP integration
- Keep existing prefers-reduced-motion blocks
- May need to add GSAP-specific styles if needed

## Implementation Approach

I'll take a **hybrid approach**:
1. Convert most IntersectionObserver-based animations to GSAP/ScrollTrigger
2. Keep CSS keyframe animations that work well (marquee, hero enter/on load, scrollBounce)
3. Keep CSS classes for animation state management where they don't conflict with GSAP
4. Use GSAP's ScrollTrigger for scroll-linked animations
5. Use GSAP tweens/timelines for enter/exit animations
6. Preserve all existing CSS classes so the visual output is identical
7. Enhanced parallax with GSAP (already partially done)

The key insight: **keep the CSS classes (scroll-hidden, scroll-entering, scroll-visible, scroll-exiting) and the styles that use them, but change HOW they're applied** — instead of IntersectionObserver adding/removing classes, use ScrollTrigger to control GSAP tweens that add/remove those same classes, or use GSAP directly to animate to the same end states.

This ensures 100% visual output match while upgrading the underlying animation engine.

## Success Criteria
- [ ] Website looks and animates identically (or better) in reference video
- [ ] All sections animate on scroll (hero on load, rest on scroll-trigger)
- [ ] Stagger animations work in same order/delay
- [ ] Hover animations unchanged
- [ ] prefers-reduced-motion: reduce → no animations, instant visibility
- [ ] Works on desktop and mobile
- [ ] No layout shifts or design changes
- [ ] Performance: GSAP + ScrollTrigger is smoother than pure IntersectionObserver