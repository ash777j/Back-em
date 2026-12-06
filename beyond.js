(() => {

    // BACK'EM — BEYOND THE GAME & UNFILTERED

    function initialiseBeyond() {

        let section = document.querySelector(
            "section#beyond, " +
            "section.beyond, " +
            "section#beyond-the-game, " +
            "section.beyond-the-game"
        );

        if (!section) {

            section = document.createElement("section");
            section.id = "beyond";

            const anchor =
                document.querySelector("section#journal, section.journal") ||
                document.querySelector("section#join, section.join") ||
                document.querySelector("footer");

            if (anchor) {
                anchor.before(section);
            } else {
                document.body.appendChild(section);
            }
        }

        section.className = "bgx-section";

        if (!section.id) {
            section.id = "beyond";
        }

        // STYLING

        const style = document.createElement("style");

        style.textContent = `

            .bgx-section {
                background: #eeede8;
                color: #111;
                padding: 60px 6% !important;
                text-align: left;
            }

            .bgx-section * {
                box-sizing: border-box;
            }

            .bgx-topline {
                display: flex;
                justify-content: space-between;
                gap: 15px;
                font-size: 10px;
                font-weight: 800;
                letter-spacing: 2px;
                color: #666;
                margin-bottom: 25px;
            }

            .bgx-editorial {
                display: grid;
                grid-template-columns: 1fr 1fr;
                align-items: center;
                gap: 50px;
            }

            .bgx-copy {
                padding: 15px 0;
            }

            .bgx-section .bgx-title {
                font-size: clamp(42px, 5.5vw, 85px) !important;
                font-weight: 700;
                line-height: .95;
                letter-spacing: -.055em;
                color: #111;
                margin: 0 0 25px;
            }

            .bgx-title span {
                display: block;
                color: #777771;
            }

            .bgx-section .bgx-subtitle {
                font-size: clamp(19px, 2vw, 28px) !important;
                line-height: 1.3;
                color: #111;
                margin: 0 0 15px;
            }

            .bgx-description {
                font-size: 15px;
                line-height: 1.8;
                color: #555550;
                max-width: 440px;
                margin: 0;
            }

            .bgx-signature {
                display: block;
                margin-top: 25px;
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 2px;
                color: #111;
            }

            /* EDITORIAL PHOTOGRAPH */

            .bgx-image {
                position: relative;
                height: clamp(260px, 28vw, 380px);
                overflow: hidden;
                background: #242424;
            }

            .bgx-image img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center;
                filter: grayscale(100%);
                transition: transform .7s ease;
            }

            .bgx-image:hover img {
                transform: scale(1.035);
            }

            .bgx-image-caption {
                position: absolute;
                bottom: 18px;
                left: 18px;
                background: rgba(0,0,0,.65);
                padding: 8px 12px;
                color: #fff;
                font-size: 9px;
                font-weight: 700;
                letter-spacing: 2px;
            }

            /* COMPACT UNFILTERED INTRODUCTION */

            .bgx-unfiltered {
                display: grid;
                grid-template-columns: 1fr auto;
                align-items: center;
                gap: 30px;
                background: #dce3d9;
                color: #242622;
                margin-top: 25px;
                padding: 30px 40px;
            }

            .bgx-label {
                display: block;
                font-size: 10px;
                font-weight: 800;
                letter-spacing: 2px;
                color: #526654;
                margin-bottom: 12px;
            }

            .bgx-unfiltered .bgx-unfiltered-title {
                font-size: clamp(28px, 3.5vw, 48px) !important;
                line-height: 1.1;
                letter-spacing: -.045em;
                color: #242622;
                margin: 0 0 10px;
            }

            .bgx-unfiltered-title span {
                color: #526654;
            }

            .bgx-unfiltered p {
                color: #414d43;
                font-size: 14px;
                line-height: 1.7;
                margin: 0 0 18px;
            }

            .bgx-cta {
                display: inline-flex;
                align-items: center;
                justify-content: space-between;
                gap: 25px;
                padding: 14px 20px;
                background: #171717;
                color: #fff !important;
                text-decoration: none;
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 1px;
                transition: background .2s ease;
            }

            .bgx-cta:hover {
                background: #414d43;
            }

            .bgx-cta:focus-visible {
                outline: 2px solid #111;
                outline-offset: 5px;
            }

            .bgx-preview-note {
                display: block;
                color: #526654;
                font-size: 10px;
                line-height: 1.6;
                margin-top: 10px;
            }

            /* UNFILTERED VISUAL */

            .bgx-orbit {
                position: relative;
                width: 170px;
                height: 170px;
                display: grid;
                place-items: center;
                flex-shrink: 0;
                border: 1px solid #b5c3b0;
                border-radius: 50%;
            }

            .bgx-orbit::before {
                content: "";
                position: absolute;
                inset: 13px;
                border: 1px solid #a3b39e;
                border-radius: 50%;
            }

            .bgx-orb {
                width: 115px;
                height: 115px;
                border-radius: 50%;
                background: radial-gradient(
                    circle at 30% 25%,
                    #e5ebdf,
                    #a0b59a 45%,
                    #697d6b 100%
                );
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 5px;
                box-shadow: 0 8px 30px #697d6b33;
                animation: bgx-breathe 5s ease-in-out infinite;
            }

            .bgx-wave {
                width: 4px;
                border-radius: 5px;
                background: #fff;
            }

            .bgx-wave:nth-child(1),
            .bgx-wave:nth-child(7) {
                height: 10px;
            }

            .bgx-wave:nth-child(2),
            .bgx-wave:nth-child(6) {
                height: 19px;
            }

            .bgx-wave:nth-child(3),
            .bgx-wave:nth-child(5) {
                height: 30px;
            }

            .bgx-wave:nth-child(4) {
                height: 42px;
            }

            @keyframes bgx-breathe {
                0%, 100% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.06);
                }
            }

            /* MOBILE */

            @media (max-width: 850px) {

                .bgx-editorial {
                    gap: 25px;
                }

                .bgx-unfiltered {
                    padding: 25px;
                }

                .bgx-orbit {
                    width: 140px;
                    height: 140px;
                }

                .bgx-orb {
                    width: 95px;
                    height: 95px;
                }
            }

            @media (max-width: 650px) {

                .bgx-section {
                    padding: 35px 5% !important;
                }

                .bgx-editorial {
                    grid-template-columns: 1fr;
                    gap: 22px;
                }

                .bgx-topline {
                    font-size: 8px;
                    letter-spacing: 1px;
                    margin-bottom: 15px;
                }

                .bgx-copy {
                    padding: 0;
                }

                .bgx-image {
                    height: 250px;
                }

                .bgx-unfiltered {
                    grid-template-columns: 1fr;
                    padding: 25px;
                    gap: 20px;
                }

                .bgx-orbit {
                    display: none;
                }

                .bgx-cta {
                    font-size: 10px;
                }
            }

            @media (prefers-reduced-motion: reduce) {

                .bgx-orb {
                    animation: none;
                }

                .bgx-image img {
                    transition: none;
                }
            }

            /* =====================================
               REFERENCE COBALT & OFF-WHITE THEME
            ===================================== */

            .bgx-section {
                max-width: 1440px;
                margin: 0 auto;
                background: var(--bg-canvas, #F4F5F7) !important;
                color: var(--ink, #0B0D12) !important;
                padding: 88px 4% !important;
            }

            .bgx-topline {
                font-family: var(--font-mono, monospace);
                color: var(--cobalt, #0044FF) !important;
                letter-spacing: 0.14em;
            }

            .bgx-title span {
                color: var(--ink-muted, #7A818E) !important;
            }

            .bgx-editorial {
                background: #FFFFFF !important;
                border: 1px solid var(--border-subtle, #E2E5EB) !important;
                border-radius: var(--radius-xl, 28px) !important;
                padding: 40px !important;
                box-shadow: var(--shadow-sm);
            }

            .bgx-image {
                border-radius: var(--radius-lg, 24px) !important;
                overflow: hidden;
                background: var(--cobalt-gradient);
            }

            .bgx-image img {
                filter: saturate(0.9) contrast(1.06) !important;
            }

            .bgx-image-caption {
                background: linear-gradient(transparent, rgba(0, 14, 52, 0.88)) !important;
                color: #FFFFFF !important;
            }

            .bgx-label {
                font-family: var(--font-mono, monospace);
                color: var(--cobalt, #0044FF) !important;
                letter-spacing: 0.14em;
            }

            .bgx-description {
                color: var(--ink-secondary, #4B5260) !important;
            }

            .bgx-unfiltered {
                background: var(--cobalt-gradient, linear-gradient(135deg, #0D52FF, #001B6B)) !important;
                border-radius: var(--radius-xl, 28px) !important;
                color: #FFFFFF !important;
                border: 0 !important;
                box-shadow: var(--shadow-lg);
            }

            .bgx-unfiltered * {
                color: #FFFFFF !important;
            }

            .bgx-orb {
                background: radial-gradient(circle, #6096FF 0%, #0044FF 60%, transparent 100%) !important;
            }

            .bgx-orbit {
                border-color: rgba(255, 255, 255, 0.28) !important;
            }

            .bgx-cta {
                background: #FFFFFF !important;
                color: var(--ink, #0B0D12) !important;
                border-radius: 999px !important;
                border: 0 !important;
                padding: 14px 26px !important;
                transition: transform 0.25s var(--ease-out), background 0.25s ease;
            }

            .bgx-cta:hover {
                background: #E8EEFF !important;
                color: var(--cobalt, #0044FF) !important;
                transform: translateY(-2px);
            }

            /* SIDE-SCROLLING BEYOND RAIL */

            .bgx-rail-wrap {
                margin: 28px 0;
            }

            .bgx-rail-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                margin-bottom: 16px;
            }

            .bgx-rail-controls {
                display: flex;
                gap: 10px;
            }

            .bgx-rail-btn {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                border: 1px solid var(--border-subtle, #E2E5EB);
                background: #FFFFFF;
                color: var(--ink, #0B0D12);
                font-size: 18px;
                cursor: pointer;
                transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
            }

            .bgx-rail-btn:hover {
                background: var(--cobalt, #0044FF);
                border-color: var(--cobalt, #0044FF);
                color: #FFFFFF;
                transform: scale(1.06);
            }

            .bgx-rail-track {
                display: flex;
                gap: 18px;
                overflow-x: auto;
                scroll-snap-type: x mandatory;
                scroll-behavior: smooth;
                scrollbar-width: none;
                padding: 6px 2px 14px;
            }

            .bgx-rail-track::-webkit-scrollbar {
                display: none;
            }

            .bgx-rail-card {
                position: relative;
                overflow: hidden;
                flex: 0 0 320px;
                scroll-snap-align: start;
                background: #FFFFFF;
                border: 1px solid var(--border-subtle, #E2E5EB);
                border-radius: var(--radius-lg, 24px);
                padding: 28px;
                min-height: 210px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                box-shadow: var(--shadow-sm);
                transition: transform 0.38s var(--ease-out), border-color 0.25s ease, box-shadow 0.38s ease;
            }

            .bgx-rail-card::after {
                content: "";
                position: absolute;
                inset: 0;
                background: linear-gradient(135deg, rgba(13, 82, 255, 0.12) 0%, transparent 65%);
                opacity: 0;
                transform: translateY(16px) rotate(3deg);
                transition: opacity 0.35s ease, transform 0.4s var(--ease-out);
                pointer-events: none;
            }

            .bgx-rail-card:hover::after {
                opacity: 1;
                transform: translateY(0) rotate(0deg);
            }

            .bgx-rail-card:hover {
                transform: translateY(-8px) rotate(-0.8deg);
                border-color: var(--cobalt, #0044FF);
                box-shadow: var(--shadow-md);
            }

            .bgx-rail-card.is-cobalt {
                background: var(--cobalt-gradient, linear-gradient(145deg, #0D52FF, #002380));
                border-color: transparent;
                color: #FFFFFF;
                box-shadow: var(--shadow-cobalt);
            }

            .bgx-rail-card.is-cobalt * {
                color: #FFFFFF !important;
            }

            .bgx-rail-num {
                font-family: var(--font-mono, monospace);
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 0.14em;
                color: var(--cobalt, #0044FF);
            }

            .bgx-rail-card h4 {
                font-size: 21px;
                font-weight: 600 !important;
                margin: 14px 0 8px;
                color: var(--ink, #0B0D12);
            }

            .bgx-rail-card p {
                font-size: 13px;
                line-height: 1.6;
                color: var(--ink-secondary, #4B5260);
                margin: 0;
            }

        `;

        document.head.appendChild(style);

        // SECTION CONTENT

        section.innerHTML = `

            <div class="bgx-topline">
                <span>BACK’EM / BEYOND SPORT</span>
                <span>ATHLETE CULTURE</span>
            </div>

            <div class="bgx-editorial">

                <div class="bgx-copy">

                    <h2 class="bgx-title">
                        BEYOND
                        <span>THE GAME.</span>
                    </h2>

                    <h3 class="bgx-subtitle">
                        You are more than your performance.
                    </h3>

                    <p class="bgx-description">
                        The victories. The setbacks.
                        The moments nobody sees.
                        We believe in the person
                        behind the athlete.
                    </p>

                    <span class="bgx-signature">
                        FOR EVERY SIDE OF YOU.
                    </span>

                </div>

                <div class="bgx-image">

                    <img
                        src="beyond.jpg"
                        alt="An athlete taking a moment away from sport"
                        loading="lazy">

                    <span class="bgx-image-caption">
                        THE HUMAN BEHIND THE ATHLETE
                    </span>

                </div>

            </div>

            <div class="bgx-rail-wrap">
                <div class="bgx-rail-header">
                    <span class="bgx-label">SIDE-SCROLL / LIFE OUTSIDE THE ARENA</span>
                    <div class="bgx-rail-controls">
                        <button type="button" class="bgx-rail-btn" id="bgx-rail-prev" aria-label="Previous card">‹</button>
                        <button type="button" class="bgx-rail-btn" id="bgx-rail-next" aria-label="Next card">›</button>
                    </div>
                </div>
                <div class="bgx-rail-track" id="bgx-rail-track">
                    <article class="bgx-rail-card is-cobalt">
                        <span class="bgx-rail-num">01 / QUIET HOURS</span>
                        <h4>Before the Warm-Up</h4>
                        <p>The headspace, music, and rituals that ground you before anyone is watching.</p>
                    </article>
                    <article class="bgx-rail-card">
                        <span class="bgx-rail-num">02 / RECOVERY</span>
                        <h4>Rest Is Part of the Work</h4>
                        <p>Learning to step back, reset, and trust the days when the body needs recovery.</p>
                    </article>
                    <article class="bgx-rail-card">
                        <span class="bgx-rail-num">03 / IDENTITY</span>
                        <h4>More Than a Stat Line</h4>
                        <p>Your friendships, studies, work, and creativity outside the scoreboard matter equally.</p>
                    </article>
                    <article class="bgx-rail-card">
                        <span class="bgx-rail-num">04 / COMMUNITY</span>
                        <h4>Shared Perspective</h4>
                        <p>Connecting with athletes who understand the pressure, doubt, and joy of showing up.</p>
                    </article>
                </div>
            </div>

            <div class="bgx-unfiltered" id="unfiltered">

                <div class="bgx-unfiltered-copy">

                    <span class="bgx-label">
                        INTRODUCING UNFILTERED
                    </span>

                    <h3 class="bgx-unfiltered-title">
                        No filters.
                        <span>Just you.</span>
                    </h3>

                    <p>
                        A space to reflect, reset
                        and reconnect with yourself.
                    </p>

                    <a
                        href="#join"
                        class="bgx-cta">

                        JOIN THE MOVEMENT
                        <span>↗</span>

                    </a>

                    <small class="bgx-preview-note">
                        Be part of BACK’EM from the beginning.
                        Live AI is planned for the future.
                    </small>

                </div>

                <div class="bgx-orbit" aria-hidden="true">

                    <div class="bgx-orb">

                        <span class="bgx-wave"></span>
                        <span class="bgx-wave"></span>
                        <span class="bgx-wave"></span>
                        <span class="bgx-wave"></span>
                        <span class="bgx-wave"></span>
                        <span class="bgx-wave"></span>
                        <span class="bgx-wave"></span>

                    </div>

                </div>

            </div>

        `;

        // FALLBACK IF PHOTOGRAPH IS UNAVAILABLE

        const image = section.querySelector(".bgx-image img");

        function handleImageError() {

            if (!image.dataset.fallback) {

                image.dataset.fallback = "true";
                image.src = "athlete.png";

            } else {

                image.closest(".bgx-image").hidden = true;
                section.querySelector(".bgx-editorial")
                    .style.gridTemplateColumns = "1fr";

            }
        }

        image.addEventListener("error", handleImageError);

        if (image.complete && image.naturalWidth === 0) {
            handleImageError();
        }

        const bgxTrack = section.querySelector("#bgx-rail-track");
        const bgxPrev = section.querySelector("#bgx-rail-prev");
        const bgxNext = section.querySelector("#bgx-rail-next");
        if (bgxTrack && bgxPrev && bgxNext) {
            bgxPrev.addEventListener("click", () => bgxTrack.scrollBy({ left: -340, behavior: "smooth" }));
            bgxNext.addEventListener("click", () => bgxTrack.scrollBy({ left: 340, behavior: "smooth" }));
        }

    }

    // START

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseBeyond
        );

    } else {

        initialiseBeyond();

    }

})();