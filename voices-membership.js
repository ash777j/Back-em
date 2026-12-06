
(() => {

    // =====================================
    // BACK'EM — VOICES MEMBERSHIP EXPERIENCE
    // =====================================

    const config = {

        joinLink: "#join"

    };


    // =====================================
    // STYLING
    // =====================================

    const style = document.createElement("style");

    style.textContent = `

        .bvm-public-note {
            border: 1px solid #444;
            padding: 20px;
            margin-top: 30px;
        }

        .bvm-public-note strong {
            display: block;
            color: #eee;
            font-size: 11px;
            letter-spacing: 1.5px;
            margin-bottom: 12px;
        }

        .bvm-public-note p {
            color: #aaa;
            font-size: 13px;
            line-height: 1.8;
            margin: 0;
        }


        /* MEMBERSHIP INVITATION */

        .bvm-invitation {
            background: #111;
            border: 1px solid #555;
            padding: 30px;
            margin-top: 30px;
            text-align: left;
        }

        .bvm-label {
            display: block;
            color: #999;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 2px;
            margin-bottom: 25px;
        }

        .bv-section .bvm-title {
            font-size: clamp(28px, 3.5vw, 48px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.045em;
            line-height: 1;
            color: white;
            margin: 0 0 25px;
        }

        .bvm-title span {
            display: block;
            color: #888;
            margin-top: 10px;
        }

        .bv-section .bvm-description {
            font-size: 13px;
            line-height: 1.8;
            color: #bbb;
            margin: 0 0 25px;
        }

        .bvm-benefits {
            border-top: 1px solid #444;
            margin-bottom: 25px;
        }

        .bvm-benefit {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 15px 0;
            border-bottom: 1px solid #333;
            font-size: 12px;
            color: #ddd;
            line-height: 1.6;
        }

        .bvm-benefit span {
            color: #999;
            font-size: 16px;
        }

        .bvm-join {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            width: 100%;
            padding: 20px;
            background: #eeede8;
            color: #111 !important;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: .8px;
            text-decoration: none;
            transition: background .2s;
        }

        .bvm-join:hover {
            background: #bbb;
        }

        .bvm-join span {
            font-size: 20px;
        }

        .bvm-note {
            display: block;
            margin-top: 18px;
            font-size: 10px;
            line-height: 1.8;
            color: #999;
            text-align: center;
        }


        /* PUBLIC SECTION INVITATION */

        .bvm-bottom {
            display: grid;
            grid-template-columns: 1.3fr 1fr;
            gap: 40px;
            align-items: center;
            border: 1px solid #444;
            padding: 35px;
            margin-top: 45px;
        }

        .bv-section .bvm-bottom h3 {
            color: white;
            font-size: clamp(25px, 4vw, 48px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.04em;
            line-height: 1;
            margin: 0 0 15px;
        }

        .bvm-bottom p {
            color: #aaa;
            font-size: 13px;
            line-height: 1.8;
            margin: 0;
        }

        .bvm-join:focus-visible {
            outline: 2px solid white;
            outline-offset: 4px;
        }


        /* MOBILE */

        @media (max-width: 700px) {

            .bvm-invitation {
                padding: 22px;
            }

            .bvm-bottom {
                grid-template-columns: 1fr;
                gap: 25px;
                padding: 25px;
            }

            .bvm-join {
                padding: 17px;
                font-size: 10px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .bvm-join {
                transition: none;
            }

        }

        /* =====================================
           REFERENCE COBALT & OFF-WHITE THEME (#voices & .bvm-*)
        ===================================== */

        #voices {
            width: calc(100% - 8%);
            max-width: 1344px;
            margin: 24px auto 80px;
            padding: 120px 4% 110px;
            border-radius: var(--radius-xl, 30px);
            background-color: var(--cobalt-deep, #001452);
            /* stadium2.jpg shown clearly, with only a light dark tint for the text.
               Lower the 0.xx values for an even clearer photo. */
            background-image:
                linear-gradient(
                    180deg,
                    rgba(4, 10, 30, 0.50) 0%,
                    rgba(4, 10, 30, 0.12) 42%,
                    rgba(4, 10, 30, 0.34) 100%
                ),
                url("stadium2.jpg");
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            color: var(--ink, #0B0D12);
            text-align: left;
            overflow: hidden;
        }

        #voices > h2 {
            font-size: clamp(32px, 4vw, 52px);
            font-weight: 600 !important;
            margin: 0 0 10px;
            color: #FFFFFF;
            text-shadow: 0 2px 18px rgba(0, 0, 0, 0.35);
        }

        #voices > .intro {
            color: rgba(255, 255, 255, 0.92);
            text-shadow: 0 1px 12px rgba(0, 0, 0, 0.35);
            font-size: 16px;
            margin: 0 0 32px;
        }

        #voices .rail-wrap {
            position: relative;
        }

        #voices .voices-rail {
            display: flex;
            gap: 18px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            scrollbar-width: none;
            padding: 8px 4px 18px;
        }

        #voices .voices-rail::-webkit-scrollbar {
            display: none;
        }

        #voices .voices-rail article {
            flex: 0 0 calc((100% - 36px) / 2.6);
            min-width: 300px;
            scroll-snap-align: start;
            background: #FFFFFF;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-lg, 24px);
            padding: 30px;
            min-height: 240px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 12px;
            box-shadow: var(--shadow-sm);
            cursor: pointer;
            transition: transform 0.35s var(--ease-out), border-color 0.25s ease, box-shadow 0.35s ease, background 0.3s ease;
        }

        #voices .voices-rail article:nth-child(even) {
            background: #FFFFFF;
        }

        #voices .voices-rail article:hover {
            transform: translateY(-6px);
            border-color: var(--cobalt, #0044FF);
            box-shadow: var(--shadow-md);
        }

        #voices .voices-rail article.active {
            background: var(--cobalt-gradient, linear-gradient(145deg, #0D52FF, #002380));
            border-color: transparent;
            color: #FFFFFF;
            box-shadow: var(--shadow-cobalt);
        }

        #voices .voices-rail article.active * {
            color: #FFFFFF !important;
        }

        #voices .voices-rail article.active a {
            background: #FFFFFF;
            color: var(--ink, #0B0D12) !important;
            border-color: #FFFFFF;
        }

        #voices .voices-rail article small {
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.14em;
            color: var(--cobalt, #0044FF);
        }

        #voices .voices-rail article h3 {
            font-size: 22px;
            font-weight: 600 !important;
            margin: 0;
            color: var(--ink, #0B0D12);
        }

        #voices .voices-rail article p {
            color: var(--ink-secondary, #4B5260);
            font-size: 14px;
            margin: 0;
        }

        #voices .voices-rail article a {
            align-self: flex-start;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            margin-top: 8px;
            padding: 9px 18px;
            border-radius: 999px;
            border: 1px solid var(--border-subtle, #E2E5EB);
            background: var(--bg-canvas, #F4F5F7);
            color: var(--ink, #0B0D12);
            font-size: 12px;
            font-weight: 700;
            transition: background 0.2s ease, color 0.2s ease;
        }

        #voices .voices-rail article a:hover {
            background: var(--bg-obsidian, #0B0D12);
            border-color: var(--bg-obsidian, #0B0D12);
            color: #FFFFFF;
        }

        #voices .rail-arrow {
            position: absolute;
            top: -64px;
            right: 0;
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: 1px solid var(--border-subtle, #E2E5EB);
            background: #FFFFFF;
            color: var(--ink, #0B0D12);
            font-size: 18px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            box-shadow: var(--shadow-sm);
            transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        #voices .rail-arrow.prev {
            left: auto;
            right: 54px;
        }

        #voices .rail-arrow.next {
            background: var(--cobalt, #0044FF);
            border-color: var(--cobalt, #0044FF);
            color: #FFFFFF;
        }

        #voices .rail-arrow:hover {
            background: var(--cobalt, #0044FF);
            border-color: var(--cobalt, #0044FF);
            color: #FFFFFF;
            transform: scale(1.06);
        }

        .bvm-invitation {
            background: var(--bg-obsidian, #0B0D12) !important;
            border: 1px solid rgba(255, 255, 255, 0.12) !important;
            border-radius: var(--radius-xl, 28px);
            padding: 36px !important;
            box-shadow: var(--shadow-lg);
        }

        .bvm-bottom {
            background: var(--cobalt-gradient, linear-gradient(135deg, #0D52FF, #001B6B)) !important;
            border: 0 !important;
            border-radius: var(--radius-xl, 28px);
            margin-top: 28px;
            box-shadow: var(--shadow-lg);
        }

        .bvm-bottom * {
            color: #FFFFFF !important;
        }

        .bvm-join {
            background: #FFFFFF !important;
            color: var(--ink, #0B0D12) !important;
            border-radius: 999px !important;
        }

        .bvm-join:hover {
            background: #E8EEFF !important;
            color: var(--cobalt, #0044FF) !important;
        }

        .bvm-public-note {
            border-radius: var(--radius-md, 18px);
            background: #FFFFFF;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
        }

        .bvm-public-note strong {
            color: var(--ink, #0B0D12) !important;
        }

        .bvm-public-note p {
            color: var(--ink-secondary, #4B5260) !important;
        }

        @media (max-width: 768px) {
            #voices {
                padding: 64px 5%;
                margin-bottom: 56px;
            }

            #voices .voices-rail {
                grid-template-columns: 1fr;
            }
        }

    `;

    document.head.appendChild(style);


    // =====================================
    // MEMBERSHIP INVITATION
    // =====================================

    function createInvitation() {

        const invitation =
            document.createElement("div");

        invitation.className = "bvm-invitation";

        invitation.innerHTML = `

            <span class="bvm-label">

                TAKE THE NEXT STEP

            </span>

            <h3 class="bvm-title">

                DON'T JUST HAVE A VOICE.

                <span>

                    BE PART OF THE CHANGE.

                </span>

            </h3>

            <p class="bvm-description">

                Your perspective matters.

                Become part of a community
                that listens, understands
                and builds with athletes.

            </p>

            <div class="bvm-benefits">

                <div class="bvm-benefit">

                    <span>↗</span>

                    Find your people.

                </div>

                <div class="bvm-benefit">

                    <span>↗</span>

                    Participate in future
                    community initiatives.

                </div>

                <div class="bvm-benefit">

                    <span>↗</span>

                    Help shape the future
                    of BACK’EM.

                </div>

            </div>

            <a
                href="${config.joinLink}"
                class="bvm-join">

                BECOME A BACK’EM ATHLETE

                <span>↗</span>

            </a>

            <small class="bvm-note">

                Membership is optional.

                You can share your perspective
                without joining.

            </small>

        `;

        return invitation;

    }


    // =====================================
    // INITIALISE
    // =====================================

    function initialiseMembership() {

        const section = document.querySelector(

            "section.bv-section, " +
            "section#voices, " +
            "section#voices-of-athletes"

        );

        if (!section) {

            console.warn(
                "BACK'EM Voices section not found."
            );

            return;

        }

        const intro = section.querySelector(
            ".bv-intro"
        );

        const panel = section.querySelector(
            "#bv-panel"
        );

        const footer = section.querySelector(
            ".bv-footer"
        );

        if (!panel) {

            console.warn(
                "Load voices.js before voices-membership.js."
            );

            return;

        }


        // =====================================
        // PUBLIC PARTICIPATION MESSAGE
        // =====================================

        if (

            intro &&

            !intro.querySelector(".bvm-public-note")

        ) {

            const note =
                document.createElement("div");

            note.className = "bvm-public-note";

            note.innerHTML = `

                <strong>

                    OPEN TO EVERY ATHLETE

                </strong>

                <p>

                    You don't have to be a BACK’EM
                    member to be heard.

                    Whatever your sport,
                    whatever your level,
                    your perspective matters.

                </p>

            `;

            intro.appendChild(note);

        }


        // =====================================
        // BOTTOM MEMBERSHIP INVITATION
        // =====================================

        if (

            footer &&

            !section.querySelector(".bvm-bottom")

        ) {

            const bottom =
                document.createElement("div");

            bottom.className = "bvm-bottom";

            bottom.innerHTML = `

                <div>

                    <span class="bvm-label">

                        YOUR VOICE IS JUST THE BEGINNING

                    </span>

                    <h3>

                        BE MORE THAN A VISITOR.

                    </h3>

                    <p>

                        Become part of the BACK’EM
                        community and help shape
                        what comes next.

                    </p>

                </div>

                <div>

                    <a
                        href="${config.joinLink}"
                        class="bvm-join">

                        BECOME A BACK’EM ATHLETE

                        <span>↗</span>

                    </a>

                    <small class="bvm-note">

                        ALL SPORTS.
                        ALL LEVELS.
                        ALL ATHLETES.

                    </small>

                </div>

            `;

            footer.before(bottom);

        }


        // =====================================
        // SHOW INVITATION ON RESPONSE REVIEW
        // =====================================

        function updateReview() {

            const review = panel.querySelector(
                ".bv-review"
            );

            const existing = panel.querySelector(
                ".bvm-invitation"
            );

            if (review && !existing) {

                panel.appendChild(
                    createInvitation()
                );

            }

        }


        // Watch for the questionnaire review screen.

        const observer = new MutationObserver(() => {

            updateReview();

        });

        observer.observe(panel, {

            childList: true

        });

        updateReview();

    }


    // =====================================
    // START
    // =====================================

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialiseMembership

        );

    } else {

        initialiseMembership();

    }

})();
