
/* =========================================================
   BACK'EM — COMPLETE WEBSITE SCROLL ANIMATIONS
   GSAP 3.12.2 + ScrollTrigger

   Covers:
   - Photographic Navigation
   - Brand Manifesto
   - Founding 20
   - Athlete Zone
   - The Unseen Athlete
   - Community
   - Voices of Athletes
   - Beyond the Game
   - Join the Community
   - Footer

   Existing HTML and CSS remain unchanged.
========================================================= */

(() => {

    "use strict";

    // -----------------------------------------------------
    // 1. CHECK GSAP
    // -----------------------------------------------------

    if (!window.gsap || !window.ScrollTrigger) {
        console.warn("BACK'EM: GSAP or ScrollTrigger not found.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Phones: don't recalculate every trigger when the browser address bar
    // shows/hides while scrolling (this is what causes jumps on mobile).
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Touch devices / small screens get lighter animations
    const IS_TOUCH = window.matchMedia(
        "(hover: none), (max-width: 768px)"
    ).matches;

    // Animated blur filters are very heavy on phone GPUs, so they are
    // switched off there (fade + slide still play). Desktop is unchanged.
    const BLUR = px => IS_TOUCH ? "blur(0px)" : "blur(" + px + "px)";

    // Scrub: on touch screens follow the finger exactly (no lag);
    // on desktop keep the original smoothing.
    const SCRUB = n => IS_TOUCH ? true : n;


    // -----------------------------------------------------
    // 2. ACCESSIBILITY
    // -----------------------------------------------------

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) {
        return;
    }


    // -----------------------------------------------------
    // 3. GLOBAL SETTINGS
    // -----------------------------------------------------

    const SETTINGS = {

        duration: 1,

        y: 35,

        stagger: 0.12,

        ease: "power3.out",

        start: "top 88%",

        toggleActions: "play none none reverse"

    };


    // -----------------------------------------------------
    // 4. PREVENT DUPLICATE ANIMATIONS
    // -----------------------------------------------------

    const animatedElements = new WeakSet();


    // -----------------------------------------------------
    // 5. CORE REVEAL FUNCTION
    // -----------------------------------------------------

    function reveal(element, options = {}) {

        if (!element || animatedElements.has(element)) {
            return;
        }

        animatedElements.add(element);

        const settings = {
            ...SETTINGS,
            ...options
        };

        gsap.fromTo(

            element,

            {
                autoAlpha: 0,
                y: settings.y,
                filter: BLUR(5)
            },

            {
                autoAlpha: 1,
                y: 0,
                filter: "blur(0px)",

                duration: settings.duration,

                ease: settings.ease,

                delay: settings.delay || 0,

                scrollTrigger: {

                    trigger: settings.trigger || element,

                    start: settings.start,

                    toggleActions: settings.toggleActions,

                    once: false

                }

            }

        );

    }


    // -----------------------------------------------------
    // 6. REVEAL GROUP
    // -----------------------------------------------------

    function revealGroup(elements, options = {}) {

        if (!elements || !elements.length) {
            return;
        }

        elements.forEach((element, index) => {

            reveal(element, {

                ...options,

                delay: (options.stagger || SETTINGS.stagger) * index

            });

        });

    }


    // -----------------------------------------------------
    // 7. PHOTOGRAPHIC NAVIGATION
    // -----------------------------------------------------

    function initPhotoNavigation() {

        const cards = document.querySelectorAll(
            ".photo-navigation .photo-card"
        );

        revealGroup(cards, {
            y: 65,
            duration: 1.2,
            stagger: 0.18,
            start: "top 85%"
        });

        const disclaimer = document.querySelector(
            ".photo-disclaimer"
        );

        reveal(disclaimer, {
            y: 15,
            duration: 0.8
        });

    }


    // -----------------------------------------------------
    // 8. BRAND MANIFESTO
    // -----------------------------------------------------

    function initManifesto() {

        const section = document.querySelector(
            ".brand-manifesto"
        );

        if (!section) return;

        const label = section.querySelector(
            ".manifesto-label"
        );

        const heading = section.querySelector(
            ".manifesto-heading"
        );

        const lines = section.querySelectorAll(
            ".manifesto-line"
        );

        const content = section.querySelector(
            ".manifesto-content"
        );

        const contentHeading = section.querySelector(
            ".manifesto-content h3"
        );

        const paragraphs = section.querySelectorAll(
            ".manifesto-description p"
        );

        const button = section.querySelector(
            ".manifesto-description .button"
        );

        const bottom = section.querySelector(
            ".manifesto-bottom"
        );

        reveal(label, {
            y: 20,
            duration: 0.8
        });

        reveal(heading, {
            y: 75,
            duration: 1.3
        });

        revealGroup(lines, {
            y: 0,
            duration: 1.2,
            stagger: 0.25
        });

        reveal(contentHeading, {
            y: 45,
            duration: 1.1
        });

        revealGroup(paragraphs, {
            y: 25,
            duration: 0.9,
            stagger: 0.13
        });

        reveal(button, {
            y: 20,
            duration: 0.9
        });

        reveal(bottom, {
            y: 20,
            duration: 0.8
        });

    }


    // -----------------------------------------------------
    // 9. FOUNDING 20 — PREMIUM SCROLL ANIMATION
    // -----------------------------------------------------

    function initFounding() {

        const section = document.querySelector(
            ".founding"
        );

        if (!section) return;

        const leftColumn = section.querySelector(
            ".split > div:first-child"
        );

        const rightColumn = section.querySelector(
            ".split > div:last-child"
        );

        const eyebrow = leftColumn?.querySelector(
            ".eyebrow"
        );

        const heading = leftColumn?.querySelector(
            "h2"
        );

        const paragraphs = rightColumn?.querySelectorAll(
            "p"
        );

        const numbers = section.querySelectorAll(
            ".numbers > span"
        );

        const bottomEyebrow = section.querySelector(
            ".numbers + .eyebrow"
        );


        // Main scroll-controlled timeline.

        const timeline = gsap.timeline({

            scrollTrigger: {

                trigger: section,

                start: "top 78%",

                end: "bottom 40%",

                scrub: SCRUB(1)

            }

        });


        // Small section label.

        if (eyebrow) {

            timeline.fromTo(

                eyebrow,

                {
                    opacity: 0,
                    y: 25,
                    filter: BLUR(5)
                },

                {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    duration: 0.7,
                    ease: "power3.out"
                }

            );

        }


        // Main heading.

        if (heading) {

            timeline.fromTo(

                heading,

                {
                    opacity: 0,
                    y: 65,
                    scale: 0.96,
                    filter: BLUR(8)
                },

                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                    duration: 1.2,
                    ease: "power3.out"
                },

                "-=0.25"

            );

        }


        // Supporting text.

        if (paragraphs?.length) {

            timeline.fromTo(

                paragraphs,

                {
                    opacity: 0,
                    x: 45,
                    filter: BLUR(5)
                },

                {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    duration: 0.9,
                    stagger: 0.18,
                    ease: "power3.out"
                },

                "-=0.55"

            );

        }


        // Twenty planned athlete places.

        if (numbers.length) {

            timeline.fromTo(

                numbers,

                {
                    opacity: 0,
                    y: 35,
                    scale: 0.65,
                    rotateX: -25
                },

                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    duration: 0.8,
                    stagger: 0.045,
                    ease: "back.out(1.4)"
                },

                "-=0.15"

            );

            numbers.forEach(number => {
                animatedElements.add(number);
            });

        }


        // Closing line.

        if (bottomEyebrow) {

            timeline.fromTo(

                bottomEyebrow,

                {
                    opacity: 0,
                    y: 25,
                    letterSpacing: "5px"
                },

                {
                    opacity: 1,
                    y: 0,
                    letterSpacing: "2px",
                    duration: 0.8,
                    ease: "power3.out"
                },

                "-=0.1"

            );

        }

    }


    // -----------------------------------------------------
    // 10. ATHLETE ZONE
    // -----------------------------------------------------

    function initZone() {

        const section = document.querySelector(
            ".zone-teaser"
        );

        if (!section) return;

        const label = section.querySelector(
            ".eyebrow"
        );

        const heading = section.querySelector("h2");

        const paragraph = section.querySelector("p");

        const button = section.querySelector(".button");

        reveal(label, {
            y: 20,
            duration: 0.8
        });

        reveal(heading, {
            y: 65,
            duration: 1.2
        });

        reveal(paragraph, {
            y: 30,
            duration: 0.9
        });

        reveal(button, {
            y: 20,
            duration: 0.9
        });

    }


    // -----------------------------------------------------
    // 11. THE UNSEEN ATHLETE
    // -----------------------------------------------------

    function initUnseen() {

        const section = document.querySelector(
            "#unseen"
        );

        if (!section) return;

        const heading = section.querySelector("h2");

        const paragraphs = section.querySelectorAll("p");

        reveal(heading, {
            y: 55,
            duration: 1.1
        });

        revealGroup(paragraphs, {
            y: 25,
            duration: 0.9,
            stagger: 0.15
        });

    }


    // -----------------------------------------------------
    // 12. COMMUNITY
    // -----------------------------------------------------

    function initCommunity() {

        const section = document.querySelector(
            ".community"
        );

        if (!section) return;

        const label = section.querySelector(
            ".eyebrow"
        );

        const heading = section.querySelector("h2");

        const intro = section.querySelector(
            ":scope > p:not(.eyebrow)"
        );

        const cards = section.querySelectorAll(
            ".benefits article"
        );

        const button = section.querySelector(
            ":scope > .button"
        );

        reveal(label, {
            y: 20
        });

        reveal(heading, {
            y: 60,
            duration: 1.2
        });

        reveal(intro, {
            y: 25
        });

        revealGroup(cards, {
            y: 55,
            duration: 1.1,
            stagger: 0.18,
            start: "top 90%"
        });

        reveal(button, {
            y: 20
        });

    }


    // -----------------------------------------------------
    // 13. VOICES OF ATHLETES
    // -----------------------------------------------------

    function initVoices() {

        const section = document.querySelector(
            "#voices"
        );

        if (!section) return;

        const heading = section.querySelector("h2");

        const intro = section.querySelector(".intro");

        const cards = section.querySelectorAll(
            ".voices-rail article"
        );

        const arrows = section.querySelectorAll(
            ".rail-arrow"
        );

        reveal(heading, {
            y: 55,
            duration: 1.1
        });

        reveal(intro, {
            y: 25
        });

        revealGroup(cards, {
            y: 45,
            duration: 1,
            stagger: 0.14
        });

        revealGroup(arrows, {
            y: 15,
            duration: 0.7,
            stagger: 0.1
        });

    }


    // -----------------------------------------------------
    // 14. BEYOND THE GAME
    // -----------------------------------------------------

    function initGallery() {

        const section = document.querySelector(
            "#gallery"
        );

        if (!section) return;

        const heading = section.querySelector("h2");

        const intro = section.querySelector(".intro");

        const tiles = section.querySelectorAll(
            ".gallery-tile"
        );

        reveal(heading, {
            y: 55,
            duration: 1.1
        });

        reveal(intro, {
            y: 25
        });

        revealGroup(tiles, {
            y: 55,
            duration: 1.1,
            stagger: 0.13
        });

    }


    // -----------------------------------------------------
    // 16. JOIN THE COMMUNITY
    // -----------------------------------------------------

    function initJoin() {

        const section = document.querySelector(
            ".join"
        );

        if (!section) return;

        const left = section.querySelector(
            ".split > div:first-child"
        );

        const right = section.querySelector(
            ".split > div:last-child"
        );

        const leftElements = left?.querySelectorAll(
            ".eyebrow, h2, p"
        );

        const formElements = right?.querySelectorAll(
            "label, button, #status"
        );

        revealGroup(leftElements, {
            y: 35,
            duration: 1,
            stagger: 0.13
        });

        revealGroup(formElements, {
            y: 25,
            duration: 0.9,
            stagger: 0.09,
            start: "top 90%"
        });

    }


    // -----------------------------------------------------
    // 17. FOOTER
    // -----------------------------------------------------

    function initFooter() {

        const footer = document.querySelector(
            ".editorial-footer"
        );

        if (!footer) return;

        const columns = footer.querySelectorAll(
            ".footer-grid > div"
        );

        const logo = footer.querySelector(".logo");

        const copyright = footer.querySelector(
            ":scope > p"
        );

        revealGroup(columns, {
            y: 45,
            duration: 1,
            stagger: 0.15
        });

        reveal(logo, {
            y: 35,
            duration: 1
        });

        reveal(copyright, {
            y: 15,
            duration: 0.8
        });

    }


    // -----------------------------------------------------
    // 18. DYNAMIC CONTENT SUPPORT
    // -----------------------------------------------------

    const dynamicSelectors = [

        ".numbers > span",

        ".benefits article",

        ".voices-rail article",

        ".gallery-tile",

        ".footer-grid > div"

    ];


    function handleDynamicElements(root) {

        if (!root || root.nodeType !== 1) {
            return;
        }

        dynamicSelectors.forEach(selector => {

            if (root.matches?.(selector)) {
                revealDynamic(root, selector);
            }

            root.querySelectorAll?.(selector).forEach(element => {
                revealDynamic(element, selector);
            });

        });

    }


    function revealDynamic(element, selector) {

        if (animatedElements.has(element)) {
            return;
        }

        // Founding 20 numbers use their own timeline.
        if (selector === ".numbers > span") {
            return;
        }

        reveal(element, {
            y: 40,
            duration: 1,
            start: "top 90%"
        });

        ScrollTrigger.refresh();

    }


    // -----------------------------------------------------
    // 19. OBSERVE NEWLY INSERTED CONTENT
    // -----------------------------------------------------

    function watchDynamicContent() {

        const observer = new MutationObserver(mutations => {

            mutations.forEach(mutation => {

                mutation.addedNodes.forEach(node => {

                    handleDynamicElements(node);

                });

            });

        });

        observer.observe(document.body, {

            childList: true,

            subtree: true

        });

    }


    // -----------------------------------------------------
    // 20. INITIALISE ALL SECTIONS
    // -----------------------------------------------------

    function init() {

        initPhotoNavigation();

        initManifesto();

        initFounding();

        initZone();

        initUnseen();

        initCommunity();

        initVoices();

        initGallery();

        initJoin();

        initFooter();

        // Reference-inspired stat counters & new manifesto/bento reveals
        revealGroup(document.querySelectorAll(".manifesto-pillar"), { y: 24, stagger: 0.1 });

        // Founding 20: blue stat card slides in from the left, the white intro card from the right.
        // These cards are built by athletes.js, so wait until they exist first.
        function slideInFoundingCards() {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let done = false;

            function setup() {
                if (done) return true;
                const left = document.querySelector("#founding .founding-stat-card");
                const right = document.querySelector("#founding .founding-intro-card");
                if (!left || !right) return false;
                done = true;
                if (reduceMotion) return true;

                // Stop the off-screen start position from creating a sideways scrollbar.
                const section = document.getElementById("founding");
                if (section) section.style.overflowX = "clip";

                [[left, -160], [right, 160]].forEach(([card, fromX]) => {
                    if (animatedElements.has(card)) return;
                    animatedElements.add(card);
                    gsap.fromTo(
                        card,
                        { autoAlpha: 0, x: fromX },
                        {
                            autoAlpha: 1,
                            x: 0,
                            duration: 1.1,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 88%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );
                });

                ScrollTrigger.refresh();
                return true;
            }

            if (setup()) return;

            const watcher = new MutationObserver(() => {
                if (setup()) watcher.disconnect();
            });
            watcher.observe(document.body, { childList: true, subtree: true });
            window.addEventListener("load", () => {
                if (setup()) watcher.disconnect();
            }, { once: true });
        }
        slideInFoundingCards();

        // Founding 20 stage ("The Founding 20." title + athlete cards) slides up on scroll-in.
        // Built by athletes.js, so wait until it exists.
        function slideUpFoundingStage() {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let done = false;

            function setup() {
                if (done) return true;
                const stage = document.querySelector("#founding .founding-stage");
                if (!stage) return false;
                done = true;
                if (reduceMotion || animatedElements.has(stage)) return true;
                animatedElements.add(stage);

                gsap.fromTo(
                    stage,
                    { autoAlpha: 0, y: 90 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 1.2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: stage,
                            start: "top 88%",
                            toggleActions: "play none none reverse"
                        },
                        // Hand the transform back so it can't affect the cards' own tilt/hover.
                        onComplete: () => gsap.set(stage, { clearProps: "transform" })
                    }
                );

                ScrollTrigger.refresh();
                return true;
            }

            if (setup()) return;

            const watcher = new MutationObserver(() => {
                if (setup()) watcher.disconnect();
            });
            watcher.observe(document.body, { childList: true, subtree: true });
            window.addEventListener("load", () => {
                if (setup()) watcher.disconnect();
            }, { once: true });
        }
        slideUpFoundingStage();

        // "UNTOLD STORIES." types itself out, letter by letter, when scrolled into view.
        // The line is built by unseen.js, so wait until it exists.
        function typeUntoldStories() {
            const SELECTOR = "#unseen .bu-collection-head h3 > span";
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const SPEED = 75;            // milliseconds per letter
            let done = false;

            function setup() {
                if (done) return true;
                const el = document.querySelector(SELECTOR);
                if (!el) return false;
                done = true;
                if (reduceMotion || el.dataset.typing) return true;
                el.dataset.typing = "true";

                const text = el.textContent.trim();
                if (!text) return true;

                // Letters stay in the layout (hidden) so the heading never jumps while typing.
                el.setAttribute("aria-label", text);
                el.textContent = "";
                const chars = [...text].map(ch => {
                    const span = document.createElement("span");
                    span.textContent = ch;
                    span.setAttribute("aria-hidden", "true");
                    span.style.display = "inline";
                    span.style.visibility = "hidden";
                    el.appendChild(span);
                    return span;
                });

                let timer = null;

                function reset() {
                    clearTimeout(timer);
                    chars.forEach(c => { c.style.visibility = "hidden"; });
                }

                function start() {
                    reset();
                    let i = 0;
                    timer = setTimeout(function typeNext() {
                        chars[i].style.visibility = "visible";
                        i++;
                        if (i < chars.length) {
                            timer = setTimeout(typeNext, SPEED);
                        }
                    }, 150);
                }

                ScrollTrigger.create({
                    trigger: el,
                    start: "top 88%",
                    onEnter: start,
                    onLeaveBack: reset
                });

                ScrollTrigger.refresh();
                return true;
            }

            if (setup()) return;

            const watcher = new MutationObserver(() => {
                if (setup()) watcher.disconnect();
            });
            watcher.observe(document.body, { childList: true, subtree: true });
            window.addEventListener("load", () => {
                if (setup()) watcher.disconnect();
            }, { once: true });
        }
        typeUntoldStories();

        // Spotlight cards ("5:00 AM Before the City Wakes" ...) slide up one by one.
        // The cards are built by unseen.js, so wait until they exist.
        function slideUpSpotlightCards() {
            const SELECTOR = "#unseen .bu-story-rail .bu-story-card";
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let done = false;

            function setup() {
                if (done) return true;
                const cards = gsap.utils.toArray(SELECTOR);
                if (cards.length < 2) return false;
                done = true;
                if (reduceMotion) return true;

                // The cards have a CSS transform transition (for hover) that would lag
                // behind GSAP, so it is switched off while they slide.
                const off = list => list.forEach(c => { c.style.transition = "none"; });
                const on = list => list.forEach(c => { c.style.transition = ""; });

                off(cards);
                gsap.set(cards, { autoAlpha: 0, y: 70 });

                ScrollTrigger.batch(cards, {
                    start: "top 90%",
                    onEnter: batch => {
                        off(batch);
                        gsap.to(batch, {
                            autoAlpha: 1,
                            y: 0,
                            duration: 0.9,
                            ease: "power3.out",
                            stagger: 0.16,          // one card after another
                            overwrite: true,
                            onComplete: () => {
                                on(batch);
                                gsap.set(batch, { clearProps: "transform" });
                            }
                        });
                    },
                    onLeaveBack: batch => {
                        off(batch);
                        gsap.to(batch, { autoAlpha: 0, y: 70, duration: 0.4, overwrite: true });
                    }
                });

                ScrollTrigger.refresh();
                return true;
            }

            if (setup()) return;

            const watcher = new MutationObserver(() => {
                if (setup()) watcher.disconnect();
            });
            watcher.observe(document.body, { childList: true, subtree: true });
            window.addEventListener("load", () => {
                if (setup()) watcher.disconnect();
            }, { once: true });
        }
        slideUpSpotlightCards();

        // Membership section (#join): every element slides up, one after another.
        // The section is built by membership.js, so wait until it exists.
        function slideUpMembership() {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let done = false;

            // In reading order: top bar, intro column, form card, bottom bar.
            const SELECTORS = [
                "#join .bm-topline",
                "#join .bm-label",
                "#join .bm-title",
                "#join .bm-description",
                "#join .bm-floating-glass",
                "#join .bm-benefit",
                "#join .bm-note",
                "#join .bm-panel",
                "#join .bm-panel-header",
                "#join .bm-progress",
                "#join #bm-content",
                "#join .bm-bottomline"
            ];

            function setup() {
                if (done) return true;
                if (!document.querySelector("#join .bm-panel") || !document.querySelector("#join .bm-title")) return false;
                done = true;
                if (reduceMotion) return true;

                const els = [];
                SELECTORS.forEach(sel => {
                    document.querySelectorAll(sel).forEach(el => {
                        if (!els.includes(el) && !animatedElements.has(el)) {
                            animatedElements.add(el);
                            els.push(el);
                        }
                    });
                });
                if (!els.length) return true;

                // Some of these have a CSS transform transition (hover) that would lag
                // behind GSAP, so it is switched off while they slide.
                const off = list => list.forEach(el => { el.style.transition = "none"; });
                const on = list => list.forEach(el => { el.style.transition = ""; });

                off(els);
                gsap.set(els, { autoAlpha: 0, y: 60 });

                ScrollTrigger.batch(els, {
                    start: "top 92%",
                    onEnter: batch => {
                        off(batch);
                        gsap.to(batch, {
                            autoAlpha: 1,
                            y: 0,
                            duration: 0.9,
                            ease: "power3.out",
                            stagger: 0.1,           // one element after another
                            overwrite: true,
                            onComplete: () => {
                                on(batch);
                                // Hands the transform back to the CSS (keeps the glass card's tilt).
                                gsap.set(batch, { clearProps: "transform" });
                            }
                        });
                    },
                    onLeaveBack: batch => {
                        off(batch);
                        gsap.to(batch, { autoAlpha: 0, y: 60, duration: 0.4, overwrite: true });
                    }
                });

                ScrollTrigger.refresh();
                return true;
            }

            if (setup()) return;

            const watcher = new MutationObserver(() => {
                if (setup()) watcher.disconnect();
            });
            watcher.observe(document.body, { childList: true, subtree: true });
            window.addEventListener("load", () => {
                if (setup()) watcher.disconnect();
            }, { once: true });
        }
        slideUpMembership();

        // Footer ("THE FUTURE BELONGS TO THE ATHLETE."): premium editorial reveal.
        //  - the headline rises line by line out of a mask, with a soft focus-in on "ATHLETE"
        //  - the top bar and description glide up
        //  - the link columns are wiped in from the left and rise one after another
        //  - the bottom bar slides up last
        // The footer is built by footer.js, so wait until it exists.
        function revealFooter() {
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let done = false;

            function setup() {
                if (done) return true;
                const footer = document.querySelector("footer.bf-footer");
                const topline = footer && footer.querySelector(".bf-topline");
                const title = footer && footer.querySelector(".bf-title");
                if (!footer || !topline || !title) return false;
                done = true;
                if (reduceMotion || animatedElements.has(footer)) return true;
                animatedElements.add(footer);

                const description = footer.querySelector(".bf-description");
                const grid = footer.querySelector(".bf-grid");
                const columns = grid ? gsap.utils.toArray(grid.children) : [];
                const bottom = footer.querySelector(".bf-bottom");

                // --- split the headline into masked lines (each <br> ends a line) ---
                if (!document.getElementById("bf-reveal-style")) {
                    const style = document.createElement("style");
                    style.id = "bf-reveal-style";
                    // Plain <div>s on purpose: the footer CSS recolours every <span> in the title.
                    style.textContent = `
                        .bf-line {
                            display: block;
                            overflow: hidden;
                            padding: 0.06em 0.25em 0.12em 0.05em;
                            margin: -0.06em -0.25em -0.12em -0.05em;
                        }
                        .bf-line-inner { display: block; will-change: transform; }
                    `;
                    document.head.appendChild(style);
                }

                const groups = [[]];
                [...title.childNodes].forEach(node => {
                    if (node.nodeName === "BR") { groups.push([]); node.remove(); }
                    else groups[groups.length - 1].push(node);
                });
                title.textContent = "";
                const inners = [];
                groups.forEach(nodes => {
                    const text = nodes.map(n => n.textContent).join("").trim();
                    if (!text) return;
                    const line = document.createElement("div");
                    line.className = "bf-line";
                    const inner = document.createElement("div");
                    inner.className = "bf-line-inner";
                    nodes.forEach(n => inner.appendChild(n));
                    // trim stray spaces at the ends of the line
                    if (inner.firstChild && inner.firstChild.nodeType === 3) inner.firstChild.nodeValue = inner.firstChild.nodeValue.replace(/^\s+/, "");
                    if (inner.lastChild && inner.lastChild.nodeType === 3) inner.lastChild.nodeValue = inner.lastChild.nodeValue.replace(/\s+$/, "");
                    line.appendChild(inner);
                    title.appendChild(line);
                    inners.push(inner);
                });

                // --- starting positions ---
                gsap.set(topline, { autoAlpha: 0, y: 22 });
                gsap.set(inners, { yPercent: 115, skewY: 5, transformOrigin: "0% 100%" });
                if (description) gsap.set(description, { autoAlpha: 0, y: 34 });
                if (grid) gsap.set(grid, { clipPath: "inset(0 100% 0 0)" });
                gsap.set(columns, { autoAlpha: 0, y: 50 });
                if (bottom) gsap.set(bottom, { autoAlpha: 0, y: 30 });

                const lastInner = inners[inners.length - 1];
                const getAthleteWords = () => gsap.utils.toArray(".athlete-word", title);

                // --- 1. headline block ---
                const hero = gsap.timeline({
                    scrollTrigger: {
                        trigger: topline,
                        start: "top 90%",
                        toggleActions: "play none none reverse"
                    },
                    defaults: { ease: "expo.out" }
                });
                hero
                    .to(topline, { autoAlpha: 1, y: 0, duration: 0.9 }, 0)
                    .to(inners, { yPercent: 0, skewY: 0, duration: 1.4, stagger: 0.14 }, 0.15);
                // "ATHLETE" comes into focus a beat after its line has risen
                hero.add(() => {
                    const words = getAthleteWords();
                    if (words.length) {
                        gsap.fromTo(words,
                            { filter: BLUR(14), opacity: 0.2 },
                            { filter: "blur(0px)", opacity: 1, duration: 1.1, ease: "power2.out",
                              onComplete: () => gsap.set(words, { clearProps: "filter,opacity" }) });
                    }
                }, 0.15 + 0.14 * Math.max(inners.length - 1, 0) + 0.35);
                if (description) hero.to(description, { autoAlpha: 1, y: 0, duration: 1 }, 0.9);

                // --- 2. link columns: wipe in, then rise one by one ---
                if (grid) {
                    const gridTl = gsap.timeline({
                        scrollTrigger: {
                            trigger: grid,
                            start: "top 92%",
                            toggleActions: "play none none reverse"
                        },
                        defaults: { ease: "power3.out" }
                    });
                    gridTl
                        .to(grid, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power2.inOut",
                                    onComplete: () => gsap.set(grid, { clearProps: "clipPath" }) }, 0)
                        .to(columns, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.2);
                }

                // --- 3. bottom bar ---
                if (bottom) {
                    gsap.to(bottom, {
                        autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out",
                        scrollTrigger: {
                            trigger: bottom,
                            start: "top 97%",
                            toggleActions: "play none none reverse"
                        }
                    });
                }

                ScrollTrigger.refresh();
                return true;
            }

            if (setup()) return;

            const watcher = new MutationObserver(() => {
                if (setup()) watcher.disconnect();
            });
            watcher.observe(document.body, { childList: true, subtree: true });
            window.addEventListener("load", () => {
                if (setup()) watcher.disconnect();
            }, { once: true });
        }
        revealFooter();

        document.querySelectorAll("[data-count-to]").forEach(el => {
            const target = Number(el.dataset.countTo || 0);
            if (!target) return;
            const counterObj = { val: 0 };
            gsap.to(counterObj, {
                val: target,
                duration: 1.4,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true
                },
                onUpdate: () => {
                    el.textContent = Math.round(counterObj.val);
                }
            });
        });

        // =====================================================
        // UNSEEN ATHLETE -> FOOTER: INTERACTIVE SCROLL-IN & SIDE-SCROLL
        // =====================================================

        function slideReveal(elements, options = {}) {
            if (!elements || !elements.length) return;
            elements.forEach((el, i) => {
                if (!el || animatedElements.has(el)) return;
                animatedElements.add(el);
                const fromX = typeof options.x === "function" ? options.x(i) : (options.x || 0);
                const fromY = options.y !== undefined ? options.y : 28;
                gsap.fromTo(
                    el,
                    { autoAlpha: 0, x: fromX, y: fromY, scale: options.scale || 1 },
                    {
                        autoAlpha: 1,
                        x: 0,
                        y: 0,
                        scale: 1,
                        duration: options.duration || 0.85,
                        delay: (options.stagger || 0.08) * i,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: options.trigger || el,
                            start: options.start || "top 88%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });
        }

        function sideScrollScrub(containerSelector, cardSelector) {
            const container = document.querySelector(containerSelector);
            if (!container) return;
            const cards = container.querySelectorAll(cardSelector);
            if (!cards.length) return;

            gsap.fromTo(
                cards,
                { x: 56 },
                {
                    x: -28,
                    ease: "none",
                    scrollTrigger: {
                        trigger: container,
                        start: "top 92%",
                        end: "bottom 15%",
                        scrub: SCRUB(0.75)
                    }
                }
            );
        }

        // 1. The Unseen Athlete (#unseen)
        slideReveal(document.querySelectorAll("#unseen .bu-hero"), { y: 36, scale: 0.97 });
        slideReveal(document.querySelectorAll("#unseen .bu-manifesto"), { y: 32 });
        // 01 slides in from the left, 02 slides in from the right.
        // The cards are built by unseen.js, so wait until they exist first.
        function slideInUnseenCards() {
            const SELECTOR = "#unseen .bu-participation-grid .bu-card";
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let done = false;

            function setup() {
                if (done) return true;
                const cards = document.querySelectorAll(SELECTOR);
                if (cards.length < 2) return false;
                done = true;
                if (reduceMotion) return true;

                cards.forEach((card, i) => {
                    if (animatedElements.has(card)) return;
                    animatedElements.add(card);

                    const fromX = i % 2 === 0 ? -160 : 160;
                    // The cards have a CSS transform transition (for hover) that would
                    // lag behind GSAP, so switch it off while sliding.
                    const noTransition = () => { card.style.transition = "none"; };

                    noTransition();
                    gsap.set(card, { autoAlpha: 0, x: fromX });

                    gsap.to(card, {
                        autoAlpha: 1,
                        x: 0,
                        duration: 1.1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 88%",
                            toggleActions: "play none none reverse",
                            onEnter: noTransition,
                            onLeaveBack: noTransition
                        },
                        onComplete: () => {
                            // Give hover back to the CSS.
                            card.style.transition = "";
                            gsap.set(card, { clearProps: "transform" });
                        }
                    });
                });

                ScrollTrigger.refresh();
                return true;
            }

            if (setup()) return;

            const watcher = new MutationObserver(() => {
                if (setup()) watcher.disconnect();
            });
            watcher.observe(document.body, { childList: true, subtree: true });
            window.addEventListener("load", () => {
                if (setup()) watcher.disconnect();
            }, { once: true });
        }
        slideInUnseenCards();
        slideReveal(document.querySelectorAll("#unseen .bu-step"), { y: 28, stagger: 0.1 });
        sideScrollScrub("#unseen .bu-story-rail", ".bu-story-card");

        // 2. Community (#community)
        slideReveal(document.querySelectorAll("#community .bc-photo"), { y: 30, scale: 0.98 });
        slideReveal(document.querySelectorAll("#community .bc-benefit"), { y: 26, stagger: 0.07 });
        slideReveal(document.querySelectorAll("#community .bc-invitation"), { y: 32, scale: 0.98 });

        // 3. Voices of Athletes (#voices) + Click-to-Highlight
        const voiceCards = document.querySelectorAll("#voices .voices-rail article");
        slideReveal(voiceCards, { x: 52, y: 14, stagger: 0.09 });
        sideScrollScrub("#voices .voices-rail", "article");
        // Hover (or keyboard focus / tap) moves the blue highlight to that card.
        // The other cards stay in the dim white theme.
        const setActiveVoice = card => {
            if (card.classList.contains("active")) return;
            voiceCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
        };
        voiceCards.forEach(card => {
            card.addEventListener("mouseenter", () => setActiveVoice(card));
            card.addEventListener("focusin", () => setActiveVoice(card));
            card.addEventListener("click", () => setActiveVoice(card));
        });

        // 4. Beyond the Game (#gallery)
        slideReveal(document.querySelectorAll("#gallery .bgx-copy"), { x: -46, y: 16 });
        slideReveal(document.querySelectorAll("#gallery .bgx-image"), { x: 46, y: 16, scale: 0.97 });
        slideReveal(document.querySelectorAll("#gallery .bgx-rail-card"), { x: 52, y: 14, stagger: 0.09 });
        sideScrollScrub("#gallery .bgx-rail-track", ".bgx-rail-card");
        slideReveal(document.querySelectorAll("#gallery .bgx-unfiltered"), { y: 34, scale: 0.98 });

        // 6. Join / Membership (#join)

        // =====================================================
        // WEBSITE_ANIMATIONS: SCROLL PROGRESS, WORD SCRUB & TILT
        // =====================================================

        if (!document.getElementById("backem-scroll-progress")) {
            const bar = document.createElement("div");
            bar.id = "backem-scroll-progress";
            bar.setAttribute("aria-hidden", "true");
            document.body.prepend(bar);

            gsap.to(bar, {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: document.documentElement,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: SCRUB(0.15)
                }
            });
        }

        function wordScrubReveal(selector) {
            const el = document.querySelector(selector);
            if (!el || el.dataset.wordScrubbed) return;
            el.dataset.wordScrubbed = "true";

            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
            const textNodes = [];
            let node;
            while ((node = walker.nextNode())) {
                if (node.nodeValue.trim().length > 0) {
                    textNodes.push(node);
                }
            }

            textNodes.forEach(textNode => {
                const frag = document.createDocumentFragment();
                const parts = textNode.nodeValue.split(/(\s+)/);
                parts.forEach(part => {
                    if (/^\s+$/.test(part)) {
                        frag.appendChild(document.createTextNode(part));
                    } else if (part.length > 0) {
                        const span = document.createElement("span");
                        span.className = "scrub-word";
                        span.textContent = part;
                        frag.appendChild(span);
                    }
                });
                textNode.parentNode.replaceChild(frag, textNode);
            });

            const words = el.querySelectorAll(".scrub-word");
            if (!words.length) return;

            gsap.fromTo(
                words,
                { opacity: 0.22 },
                {
                    opacity: 1,
                    stagger: 0.06,
                    ease: "none",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 82%",
                        end: "bottom 42%",
                        scrub: SCRUB(0.5)
                    }
                }
            );
        }

        wordScrubReveal(".manifesto-heading");
        wordScrubReveal("#unseen .bu-manifesto strong");

        // Floating tilted glass card scrub (#join)
        const floatingGlass = document.querySelector("#join .bm-floating-glass");
        if (floatingGlass) {
            gsap.fromTo(
                floatingGlass,
                { rotate: -8, y: 24 },
                {
                    rotate: 2,
                    y: -12,
                    ease: "none",
                    scrollTrigger: {
                        trigger: "#join",
                        start: "top 85%",
                        end: "bottom 25%",
                        scrub: SCRUB(0.6)
                    }
                }
            );
        }

        // =====================================================
        // COMPLETE WEBSITE SCROLL COVERAGE (animationss.mp4)
        // =====================================================

        // A. Sticky Header scroll state
        const headerEl = document.querySelector("header");
        if (headerEl) {
            ScrollTrigger.create({
                start: "top -40",
                onEnter: () => headerEl.classList.add("is-scrolled"),
                onLeaveBack: () => headerEl.classList.remove("is-scrolled")
            });
        }

        // B. Hero (#home) scrub parallax
        const heroEl = document.querySelector("#home");
        if (heroEl) {
            const heroWord = heroEl.querySelector("h1");
            const heroImg = heroEl.querySelector(".hero-athlete");
            const heroCard = heroEl.querySelector(".hero-stat-card");
            if (heroWord) {
                gsap.to(heroWord, {
                    y: -50,
                    scale: 0.96,
                    ease: "none",
                    scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: SCRUB(0.5) }
                });
            }
            if (heroImg) {
                gsap.to(heroImg, {
                    y: 45,
                    ease: "none",
                    scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: SCRUB(0.5) }
                });
            }

            if (heroCard) {
                gsap.to(heroCard, {
                    y: -36,
                    rotate: 2,
                    ease: "none",
                    scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: SCRUB(0.6) }
                });
            }
        }

        // C. Marquee velocity scrub
        document.querySelectorAll(".marquee-track").forEach(track => {
            gsap.to(track, {
                xPercent: -10,
                ease: "none",
                scrollTrigger: { trigger: track, start: "top bottom", end: "bottom top", scrub: SCRUB(0.8) }
            });
        });

        // D. Photo Navigation Cards (rotating/tilting scrub + reveal)
        document.querySelectorAll(".photo-navigation .photo-card").forEach((card, i) => {
            gsap.fromTo(
                card,
                { rotate: i % 2 === 0 ? -3 : 3, scale: 0.95 },
                {
                    rotate: 0,
                    scale: 1,
                    ease: "none",
                    scrollTrigger: { trigger: card, start: "top 92%", end: "top 45%", scrub: SCRUB(0.6) }
                }
            );
        });

        // E. Manifesto (#vision) visual parallax & actions
        const manifestoVisualImg = document.querySelector("#vision .manifesto-visual img");
        if (manifestoVisualImg) {
            gsap.fromTo(
                manifestoVisualImg,
                { y: -24, scale: 1.08 },
                {
                    y: 24,
                    scale: 1,
                    ease: "none",
                    scrollTrigger: { trigger: "#vision .manifesto-visual", start: "top bottom", end: "bottom top", scrub: SCRUB(0.6) }
                }
            );
        }
        slideReveal(document.querySelectorAll("#vision .manifesto-visual, #vision .manifesto-badge, #vision .manifesto-actions"), { y: 26, stagger: 0.1 });

        // F. Founding 20 (#founding) stage bg & controls
        const foundingBg = document.querySelector("#founding .founding-stage-bg");
        if (foundingBg) {
            gsap.fromTo(
                foundingBg,
                { scale: 0.92, y: 24 },
                {
                    scale: 1.03,
                    y: -12,
                    ease: "none",
                    scrollTrigger: { trigger: foundingBg, start: "top 90%", end: "bottom 30%", scrub: SCRUB(0.6) }
                }
            );
        }
        slideReveal(document.querySelectorAll("#founding .founding-controls, #founding .founding-footer"), { y: 24, stagger: 0.1 });

        // G. Athlete Zone (#zone) elements & orbit scrub
        slideReveal(document.querySelectorAll("#zone .zpc-top, #zone .zpc-title, #zone .zpc-description, #zone .zpc-button, #zone .zpc-bottom"), { y: 24, stagger: 0.08 });
        const zpcSymbol = document.querySelector("#zone .zpc-symbol");
        if (zpcSymbol) {
            gsap.fromTo(
                zpcSymbol,
                { rotate: -25, scale: 0.9 },
                {
                    rotate: 20,
                    scale: 1.04,
                    ease: "none",
                    scrollTrigger: { trigger: "#zone", start: "top 85%", end: "bottom 20%", scrub: SCRUB(0.7) }
                }
            );
        }

        // H. Unseen Athlete (#unseen) remaining text & hero parallax
        const buHeroImg = document.querySelector("#unseen .bu-hero img");
        if (buHeroImg) {
            gsap.fromTo(
                buHeroImg,
                { y: -25, scale: 1.08 },
                {
                    y: 25,
                    scale: 1,
                    ease: "none",
                    scrollTrigger: { trigger: "#unseen .bu-hero", start: "top bottom", end: "bottom top", scrub: SCRUB(0.6) }
                }
            );
        }
        slideReveal(document.querySelectorAll("#unseen .bu-heading, #unseen .bu-collection h3, #unseen .bu-collection p, #unseen .bu-coming-soon"), { y: 24, stagger: 0.08 });

        // I. Community (#community) remaining headers & detail
        slideReveal(document.querySelectorAll("#community .bc-topline, #community .bc-title, #community .bc-description, #community .bc-manifesto, #community .bc-membership-header, #community .bc-detail"), { y: 26, stagger: 0.08 });

        // J. Voices of Athletes (#voices) headers & invitation
        slideReveal(document.querySelectorAll("#voices > h2, #voices > .intro, #voices .rail-arrow, .bvm-invitation, .bvm-bottom, .bvm-public-note"), { y: 26, stagger: 0.08 });

        // K. Beyond the Game (#gallery) headers & orbit scrub
        slideReveal(document.querySelectorAll("#gallery .bgx-topline, #gallery .bgx-rail-header"), { y: 22, stagger: 0.08 });
        const bgxOrbit = document.querySelector("#gallery .bgx-orbit");
        if (bgxOrbit) {
            gsap.fromTo(
                bgxOrbit,
                { rotate: -20, scale: 0.9 },
                {
                    rotate: 25,
                    scale: 1.06,
                    ease: "none",
                    scrollTrigger: { trigger: "#gallery .bgx-unfiltered", start: "top 85%", end: "bottom 20%", scrub: SCRUB(0.7) }
                }
            );
        }

        // M. Join / Membership (#join) headers & bottomline

        // N. Footer (.bf-footer) complete reveal

        watchDynamicContent();

        // Refresh after images and layout have settled.

        window.addEventListener("load", () => {

            ScrollTrigger.refresh();

        });

        // Refresh on resize.

        window.addEventListener("resize", () => {

            ScrollTrigger.refresh();

        });

        ScrollTrigger.refresh();

        console.log(
            "BACK'EM: All scroll animations initialised."
        );

    }


    // -----------------------------------------------------
    // 21. START AFTER DEFERRED SCRIPTS HAVE RUN
    // -----------------------------------------------------

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init,
            { once: true }
        );

    } else {

        init();

    }

})();
