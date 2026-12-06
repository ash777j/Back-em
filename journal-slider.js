
(() => {

    function initialiseJournalSlider() {

        const section = document.querySelector(
            "#journal.bj-section"
        );

        if (!section) {
            console.warn("BACK'EM Journal not found.");
            return;
        }

        const grid = section.querySelector("#bj-grid");

        if (!grid || section.querySelector(".bjs-controls")) {
            return;
        }

        // =====================================
        // SLIDER STYLING
        // =====================================

        const style = document.createElement("style");

        style.textContent = `

            #journal #bj-grid {
                display: flex !important;
                gap: 20px;
                overflow-x: auto;
                scroll-snap-type: x mandatory;
                scroll-behavior: smooth;
                scrollbar-width: none;
                padding: 5px 0 15px;
            }

            #journal #bj-grid::-webkit-scrollbar {
                display: none;
            }

            #journal #bj-grid .bj-card {
                flex: 0 0 calc((100% - 40px) / 3);
                min-width: 0;
                scroll-snap-align: start;
            }

            #journal .bjs-controls {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 20px;
                padding: 18px 24px;
                margin-bottom: 24px;
                background: #FFFFFF;
                border: 1px solid var(--border-subtle, #E2E5EB);
                border-radius: var(--radius-md, 18px);
                box-shadow: var(--shadow-sm);
            }

            #journal .bjs-counter {
                display: flex;
                align-items: baseline;
                gap: 6px;
                white-space: nowrap;
            }

            #journal .bjs-current {
                font-family: var(--font-heading);
                font-size: 28px;
                font-weight: 700;
                color: var(--ink, #0B0D12);
            }

            #journal .bjs-total {
                font-family: var(--font-mono, monospace);
                font-size: 12px;
                color: var(--ink-muted, #7A818E);
            }

            #journal .bjs-indicators {
                display: flex;
                flex: 1;
                gap: 6px;
            }

            #journal .bjs-dot {
                flex: 1;
                min-width: 0;
                height: 24px;
                border: 0;
                padding: 0;
                background: transparent;
                cursor: pointer;
                position: relative;
            }

            #journal .bjs-dot::after {
                content: "";
                position: absolute;
                left: 0;
                right: 0;
                top: 10px;
                height: 3px;
                border-radius: 999px;
                background: var(--border-subtle, #E2E5EB);
                transition: background .3s;
            }

            #journal .bjs-dot.active::after {
                background: var(--cobalt, #0044FF);
            }

            #journal .bjs-buttons {
                display: flex;
                gap: 8px;
            }

            #journal .bjs-button {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: #FFFFFF;
                color: var(--ink, #0B0D12);
                border: 1px solid var(--border-subtle, #E2E5EB);
                font-family: inherit;
                font-size: 18px;
                cursor: pointer;
                transition: background .2s, color .2s, border-color .2s, transform .2s;
            }

            #journal .bjs-button.bjs-next {
                background: var(--bg-obsidian, #0B0D12);
                border-color: var(--bg-obsidian, #0B0D12);
                color: #FFFFFF;
            }

            #journal .bjs-button:hover {
                background: var(--cobalt, #0044FF);
                border-color: var(--cobalt, #0044FF);
                color: #FFFFFF;
                transform: scale(1.06);
            }

            #journal .bjs-button:disabled {
                opacity: .35;
                cursor: default;
                transform: none;
            }

            #journal .bjs-pause {
                font-size: 13px;
            }

            #journal .bjs-caption {
                display: flex;
                justify-content: space-between;
                gap: 10px;
                color: var(--cobalt, #0044FF);
                font-family: var(--font-mono, monospace);
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 0.14em;
                margin: 20px 0 10px;
            }

            @media (max-width: 950px) {

                #journal #bj-grid .bj-card {
                    flex-basis: calc((100% - 20px) / 2);
                }

            }

            @media (max-width: 600px) {

                #journal #bj-grid .bj-card {
                    flex-basis: 100%;
                }

                #journal .bjs-controls {
                    gap: 10px;
                }

                #journal .bjs-button {
                    width: 36px;
                    height: 36px;
                }

                #journal .bjs-current {
                    font-size: 25px;
                }

            }

            @media (prefers-reduced-motion: reduce) {

                #journal #bj-grid {
                    scroll-behavior: auto;
                }

                #journal .bjs-dot::after {
                    transition: none;
                }

            }

        `;

        document.head.appendChild(style);


        // =====================================
        // CREATE SLIDER CONTROLS
        // =====================================

        const caption = document.createElement("div");

        caption.className = "bjs-caption";

        caption.innerHTML = `
            <span>EXPLORE THE EDITION</span>
            <span>SWIPE / NAVIGATE</span>
        `;

        grid.before(caption);

        const controls = document.createElement("div");

        controls.className = "bjs-controls";

        controls.innerHTML = `

            <div class="bjs-counter">

                <span class="bjs-current">01</span>

                <span class="bjs-total">/ 06</span>

            </div>

            <div class="bjs-indicators"></div>

            <div class="bjs-buttons">

                <button
                    type="button"
                    class="bjs-button bjs-pause"
                    aria-label="Pause automatic sliding">

                    Ⅱ

                </button>

                <button
                    type="button"
                    class="bjs-button bjs-prev"
                    aria-label="Previous story">

                    ←

                </button>

                <button
                    type="button"
                    class="bjs-button bjs-next"
                    aria-label="Next story">

                    →

                </button>

            </div>

        `;

        grid.after(controls);


        // =====================================
        // SLIDER STATE
        // =====================================

        const currentLabel = controls.querySelector(
            ".bjs-current"
        );

        const totalLabel = controls.querySelector(
            ".bjs-total"
        );

        const indicators = controls.querySelector(
            ".bjs-indicators"
        );

        const pauseButton = controls.querySelector(
            ".bjs-pause"
        );

        const previousButton = controls.querySelector(
            ".bjs-prev"
        );

        const nextButton = controls.querySelector(
            ".bjs-next"
        );

        const dialog = section.querySelector(
            "#bj-dialog"
        );

        const motion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let current = 0;
        let paused = motion.matches;
        let hovering = false;
        let visible = true;
        let timer = null;
        let scrollTimer = null;

        function getCards() {

            return Array.from(
                grid.querySelectorAll(".bj-card")
            );

        }

        function visibleCards() {

            if (window.innerWidth <= 600) return 1;

            if (window.innerWidth <= 950) return 2;

            return 3;

        }

        function lastPosition() {

            return Math.max(
                0,
                getCards().length - visibleCards()
            );

        }

        function formatNumber(number) {

            return String(number).padStart(2, "0");

        }


        // =====================================
        // UPDATE CONTROLS
        // =====================================

        function updateControls() {

            const positions = lastPosition() + 1;

            currentLabel.textContent =
                formatNumber(current + 1);

            totalLabel.textContent =
                "/ " + formatNumber(positions);

            indicators.replaceChildren();

            for (let i = 0; i < positions; i++) {

                const dot = document.createElement(
                    "button"
                );

                dot.type = "button";

                dot.className = "bjs-dot";

                dot.classList.toggle(
                    "active",
                    i === current
                );

                dot.setAttribute(
                    "aria-label",
                    "Go to slide " + (i + 1)
                );

                dot.setAttribute(
                    "aria-current",
                    i === current ? "true" : "false"
                );

                dot.addEventListener("click", () => {

                    goTo(i);
                    restartTimer();

                });

                indicators.appendChild(dot);

            }

            previousButton.disabled = positions <= 1;

            nextButton.disabled = positions <= 1;

            pauseButton.disabled = positions <= 1;

            pauseButton.textContent =
                paused ? "▶" : "Ⅱ";

            pauseButton.setAttribute(
                "aria-label",
                paused
                    ? "Play automatic sliding"
                    : "Pause automatic sliding"
            );

        }


        // =====================================
        // SLIDE TO POSITION
        // =====================================

        function goTo(index, instant = false) {

            const cards = getCards();

            if (!cards.length) return;

            const positions = lastPosition() + 1;

            current = (
                index + positions
            ) % positions;

            const offset =
                cards[current].offsetLeft -
                cards[0].offsetLeft;

            grid.scrollTo({

                left: offset,

                behavior:
                    instant || motion.matches
                        ? "instant"
                        : "smooth"

            });

            updateControls();

        }


        // =====================================
        // AUTOMATIC ROTATION
        // =====================================

        function restartTimer() {

            clearInterval(timer);

            if (paused || lastPosition() === 0) {
                return;
            }

            timer = setInterval(() => {

                if (
                    hovering ||
                    !visible ||
                    document.hidden ||
                    section.contains(document.activeElement) ||
                    (dialog && dialog.open)
                ) {
                    return;
                }

                goTo(current + 1);

            }, 6000);

        }


        // =====================================
        // MANUAL NAVIGATION
        // =====================================

        previousButton.addEventListener(
            "click",
            () => {

                goTo(current - 1);

                restartTimer();

            }
        );

        nextButton.addEventListener(
            "click",
            () => {

                goTo(current + 1);

                restartTimer();

            }
        );

        pauseButton.addEventListener(
            "click",
            () => {

                paused = !paused;

                updateControls();

                restartTimer();

            }
        );


        // Pause while the athlete interacts.

        grid.addEventListener("mouseenter", () => {
            hovering = true;
        });

        grid.addEventListener("mouseleave", () => {
            hovering = false;
        });

        grid.addEventListener("touchstart", () => {

            paused = true;

            updateControls();

            restartTimer();

        }, { passive: true });


        // =====================================
        // SYNC MOBILE SWIPING
        // =====================================

        grid.addEventListener("scroll", () => {

            clearTimeout(scrollTimer);

            scrollTimer = setTimeout(() => {

                const cards = getCards();

                if (!cards.length) return;

                let closest = 0;

                let distance = Infinity;

                for (
                    let i = 0;
                    i <= lastPosition();
                    i++
                ) {

                    const offset =
                        cards[i].offsetLeft -
                        cards[0].offsetLeft;

                    const difference = Math.abs(
                        grid.scrollLeft - offset
                    );

                    if (difference < distance) {

                        distance = difference;

                        closest = i;

                    }

                }

                if (closest !== current) {

                    current = closest;

                    updateControls();

                }

            }, 150);

        }, { passive: true });


        // =====================================
        // CATEGORY FILTER COMPATIBILITY
        // =====================================

        const observer = new MutationObserver(() => {

            current = 0;

            goTo(0, true);

            restartTimer();

        });

        observer.observe(grid, {

            childList: true

        });


        // =====================================
        // VISIBILITY AND RESPONSIVE BEHAVIOUR
        // =====================================

        if ("IntersectionObserver" in window) {

            const visibilityObserver =
                new IntersectionObserver(entries => {

                    visible = entries[0].isIntersecting;

                });

            visibilityObserver.observe(grid);

        }

        window.addEventListener("resize", () => {

            current = Math.min(
                current,
                lastPosition()
            );

            goTo(current, true);

            restartTimer();

        });

        motion.addEventListener("change", event => {

            if (event.matches) {

                paused = true;

                updateControls();

                restartTimer();

            }

        });


        // =====================================
        // START
        // =====================================

        goTo(0, true);

        restartTimer();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseJournalSlider
        );

    } else {

        initialiseJournalSlider();

    }

})();
