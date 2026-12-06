---
name: hero-style-scroll-animations
description: Updated scroll-animations.js to match hero section's slide-in/fade-in animation style across all GSAP ScrollTrigger sections
metadata:
  type: project
---

All scroll-triggered sections now use the hero section's entrance animation style:
- baseY: 25 (matches hero logo translateY(25px) fade up)
- athleteX: 30 (matches hero athlete translateX(-30px) slide from left)
- duration: 1.0s (matches hero logo duration), athleteDuration: 1.2s
- ease: power3.out (close to cubic-bezier(0.16, 1, 0.3, 1) = hero's ease-out)
- stagger: 0.1s (consistent across all grouped elements)
- start: 'top 88%', end: 'bottom 12%'
- All sections covered: photo-nav, brand-manifesto, founding 20, zone teaser, unseen, community, voices, gallery, journal, join (form), footer, project, beyond section

See scroll-animations.js for full implementation.

Related: [[index.html-hero-keyframes]] — hero uses CSS keyframes logoEnter (opacity 0→1, translateY 25px→0, 1s) and athleteEnter (opacity 0→1, translateX -30px→0, 1.3s)