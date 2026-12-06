
(() => {

    // =====================================
    // BACK'EM — COMMUNITY & MEMBERSHIP
    // =====================================

    const config = {
        image: "community.jpg",
        joinLink: "#join"
    };


    // =====================================
    // MEMBERSHIP BENEFITS
    // =====================================

    const benefits = [

        {
            number: "01",
            icon: "◎",
            title: "YOUR IDENTITY.",
            description: "Every athlete has a story.",
            heading: "MORE THAN A NAME.",
            detail: "Your Athlete Passport will represent who you are, your sport, your ambitions and the journey that makes you unique.",
            features: [
                "Personal athlete profile",
                "Your sporting journey",
                "Milestones and achievements"
            ]
        },

        {
            number: "02",
            icon: "↗",
            title: "YOUR PROGRESS.",
            description: "Become better on your own terms.",
            heading: "YOUR JOURNEY. YOUR PACE.",
            detail: "A dedicated space designed to help you understand your progress, stay consistent and celebrate your personal victories.",
            features: [
                "Personal performance tracking",
                "Goals and achievements",
                "Training and reflection tools"
            ]
        },

        {
            number: "03",
            icon: "∞",
            title: "YOUR PEOPLE.",
            description: "Find people who understand.",
            heading: "BETTER TOGETHER.",
            detail: "Connect with athletes who share your passion, exchange experiences and discover perspectives beyond your own sport.",
            features: [
                "Community conversations",
                "Shared sporting experiences",
                "Meaningful connections"
            ]
        },

        {
            number: "04",
            icon: "✦",
            title: "YOUR CHALLENGES.",
            description: "Discover what you're capable of.",
            heading: "GO BEYOND YOUR LIMITS.",
            detail: "Take part in community challenges that celebrate consistency, discipline, recovery and personal growth rather than just winning.",
            features: [
                "Community challenges",
                "Personal milestones",
                "Collective growth"
            ]
        },

        {
            number: "05",
            icon: "≋",
            title: "YOUR VOICE.",
            description: "Your perspective matters.",
            heading: "BE PART OF THE CHANGE.",
            detail: "Contribute your experiences, ideas and perspectives. Help us understand athletes better and shape the direction of BACK’EM.",
            features: [
                "Member feedback sessions",
                "Athlete story submissions",
                "Community-led initiatives"
            ]
        },

        {
            number: "06",
            icon: "→",
            title: "YOUR ACCESS.",
            description: "Be closer to what's next.",
            heading: "BE PART OF THE JOURNEY.",
            detail: "Experience the evolution of BACK’EM from within the community, with opportunities to discover new initiatives and future developments.",
            features: [
                "Community announcements",
                "Member experiences",
                "Early access opportunities"
            ]
        }

    ];


    // =====================================
    // STYLING
    // =====================================

    const style = document.createElement("style");

    style.textContent = `

        .bc-community {
            background: #eeede8;
            color: #111;
            padding: 0 !important;
            text-align: left;
            overflow: hidden;
        }

        .bc-community * {
            box-sizing: border-box;
        }

        .bc-intro {
            padding: 85px 6% 55px;
        }

        .bc-topline {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            color: #666;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 2px;
            margin-bottom: 35px;
        }

        .bc-community .bc-title {
            font-size: clamp(42px, 7.5vw, 115px);
            font-style: italic;
            font-weight: 900;
            letter-spacing: -.06em;
            line-height: .95;
            color: #111;
            margin: 0 0 30px;
        }

        .bc-title span {
            display: block;
            color: #777;
        }

        .bc-community .bc-description {
            font-size: 15px;
            line-height: 1.8;
            color: #555;
            max-width: 650px;
            margin: 0;
        }


        /* COMMUNITY PHOTOGRAPH */

        .bc-photo {
            position: relative;
            height: clamp(320px, 45vw, 650px);
            background: #222;
            overflow: hidden;
        }

        .bc-photo img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
            filter: grayscale(100%);
            transition: transform .8s ease;
        }

        .bc-photo:hover img {
            transform: scale(1.025);
        }

        .bc-photo-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(
                transparent 25%,
                rgba(0,0,0,.8)
            );
        }

        .bc-photo-caption {
            position: absolute;
            bottom: 35px;
            left: 6%;
            right: 6%;
            display: flex;
            align-items: end;
            justify-content: space-between;
            gap: 20px;
            color: white;
        }

        .bc-photo-caption strong {
            font-size: clamp(35px, 6vw, 85px);
            font-style: italic;
            font-weight: 900;
            letter-spacing: -.05em;
            line-height: .95;
        }

        .bc-photo-caption small {
            font-size: 9px;
            letter-spacing: 1px;
            color: #ddd;
        }


        /* COMMUNITY STRIP */

        .bc-strip {
            background: #111;
            color: white;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
        }

        .bc-strip span {
            padding: 25px 10px;
            text-align: center;
            border-right: 1px solid #444;
            font-size: clamp(11px, 1.6vw, 19px);
            font-weight: 900;
            font-style: italic;
        }

        .bc-strip span:last-child {
            border-right: 0;
        }


        /* MEMBERSHIP EXPERIENCE */

        .bc-membership {
            padding: 85px 6%;
        }

        .bc-label {
            display: block;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 2px;
            color: #777;
            margin-bottom: 25px;
        }

        .bc-community .bc-heading {
            font-size: clamp(35px, 5.5vw, 80px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.045em;
            line-height: 1;
            color: #111;
            margin: 0 0 25px;
        }

        .bc-membership-header {
            display: grid;
            grid-template-columns: 1.2fr 1fr;
            gap: 40px;
            align-items: end;
            margin-bottom: 45px;
        }

        .bc-benefit-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
        }

        .bc-benefit {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            width: 100%;
            min-height: 230px;
            padding: 28px;
            border: 1px solid #bdbdb6;
            background: transparent;
            color: #111;
            cursor: pointer;
            font-family: inherit;
            transition: background .25s,
                        color .25s,
                        transform .25s;
        }

        .bc-benefit:hover {
            transform: translateY(-4px);
            border-color: #111;
        }

        .bc-benefit.active {
            background: #111;
            color: white;
            border-color: #111;
        }

        .bc-benefit-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            margin-bottom: 35px;
        }

        .bc-benefit-icon {
            font-size: 48px;
            line-height: 1;
            font-weight: 700;
        }

        .bc-benefit-number {
            color: #888;
            font-size: 12px;
            letter-spacing: 1px;
        }

        .bc-benefit strong {
            display: block;
            font-size: clamp(17px, 2vw, 25px);
            font-weight: 900;
            font-style: italic;
            line-height: 1.2;
            margin-bottom: 15px;
        }

        .bc-benefit-description {
            font-size: 13px;
            line-height: 1.7;
            opacity: .75;
        }


        /* INTERACTIVE DETAIL PANEL */

        .bc-detail {
            display: grid;
            grid-template-columns: 1.2fr 1fr;
            gap: 45px;
            padding: 40px;
            margin-top: 15px;
            border: 1px solid #bdbdb6;
            background: #e4e3de;
        }

        .bc-community .bc-detail h3 {
            font-size: clamp(25px, 3.5vw, 45px);
            font-weight: 900;
            font-style: italic;
            line-height: 1;
            color: #111;
            margin: 0 0 20px;
        }

        .bc-community .bc-detail p {
            color: #555;
            font-size: 14px;
            line-height: 1.8;
            margin: 0;
        }

        .bc-detail-list {
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .bc-detail-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 17px 0;
            border-bottom: 1px solid #c4c3bd;
            font-size: 13px;
            color: #333;
        }

        .bc-detail-item:last-child {
            border-bottom: 0;
        }

        .bc-detail-item span {
            font-size: 18px;
            color: #777;
        }

        .bc-detail.animate {
            animation: bcReveal .35s ease both;
        }

        @keyframes bcReveal {

            from {
                opacity: .4;
                transform: translateY(5px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }

        }

        .bc-development-note {
            color: #666;
            font-size: 11px;
            line-height: 1.7;
            margin-top: 20px;
        }


        /* COMMUNITY MANIFESTO */

        .bc-manifesto {
            padding: 75px 6%;
            border-top: 1px solid #c4c3bd;
        }

        .bc-community .bc-manifesto-title {
            font-size: clamp(30px, 5vw, 75px);
            font-style: italic;
            font-weight: 900;
            letter-spacing: -.045em;
            line-height: 1.05;
            color: #111;
            max-width: 1200px;
            margin: 0 0 30px;
        }

        .bc-manifesto-title span {
            display: block;
            color: #777;
            margin-top: 12px;
        }


        /* MEMBERSHIP INVITATION */

        .bc-invitation {
            background: #111;
            color: white;
            padding: 85px 6%;
        }

        .bc-invitation .bc-label {
            color: #aaa;
        }

        .bc-community .bc-invitation-title {
            font-size: clamp(38px, 7vw, 100px);
            font-style: italic;
            font-weight: 900;
            letter-spacing: -.055em;
            line-height: .95;
            color: white;
            margin: 0 0 30px;
        }

        .bc-invitation-title span {
            display: block;
            color: #888;
            margin-top: 15px;
        }

        .bc-community .bc-invitation p {
            color: #bbb;
            font-size: 15px;
            line-height: 1.8;
            max-width: 600px;
            margin: 0 0 35px;
        }

        .bc-join {
            display: inline-flex;
            justify-content: space-between;
            align-items: center;
            gap: 50px;
            background: #eeede8;
            color: #111;
            padding: 22px 30px;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 1px;
            text-decoration: none;
            transition: background .25s;
        }

        .bc-join:hover {
            background: #bbb;
            color: #111;
        }

        .bc-join span {
            font-size: 20px;
        }

        .bc-join-note {
            display: block;
            color: #999;
            font-size: 10px;
            letter-spacing: 1.5px;
            line-height: 1.7;
            margin-top: 20px;
        }

        .bc-benefit:focus-visible,
        .bc-join:focus-visible {
            outline: 2px solid #888;
            outline-offset: 4px;
        }


        /* RESPONSIVE DESIGN */

        @media (max-width: 950px) {

            .bc-membership-header {
                grid-template-columns: 1fr;
                gap: 15px;
            }

            .bc-benefit-grid {
                grid-template-columns: repeat(2, 1fr);
            }

        }

        @media (max-width: 700px) {

            .bc-intro {
                padding: 55px 5% 40px;
            }

            .bc-membership,
            .bc-manifesto,
            .bc-invitation {
                padding: 55px 5%;
            }

            .bc-benefit {
                min-height: 200px;
                padding: 20px;
            }

            .bc-detail {
                grid-template-columns: 1fr;
                gap: 20px;
                padding: 25px;
            }

            .bc-photo-caption {
                flex-direction: column;
                align-items: flex-start;
            }

            .bc-topline {
                font-size: 8px;
                letter-spacing: 1px;
            }

        }

        @media (max-width: 420px) {

            .bc-benefit {
                padding: 15px;
                min-height: 190px;
            }

            .bc-benefit strong {
                font-size: 16px;
            }

            .bc-benefit-icon {
                font-size: 35px;
            }

            .bc-benefit-description {
                font-size: 11px;
            }

            .bc-join {
                width: 100%;
                gap: 10px;
                padding: 20px;
                font-size: 10px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .bc-benefit,
            .bc-photo img,
            .bc-join {
                transition: none;
            }

            .bc-detail.animate {
                animation: none;
            }

        }

        /* =====================================
           REFERENCE COBALT & OFF-WHITE THEME
        ===================================== */

        .bc-community {
            background: var(--bg-canvas, #F4F5F7) !important;
            color: var(--ink, #0B0D12) !important;
            padding: 88px 4% !important;
            max-width: 1440px;
            margin: 0 auto;
        }

        .bc-intro {
            padding: 0 0 40px !important;
            background: transparent !important;
        }

        .bc-topline {
            font-family: var(--font-mono, monospace);
            color: var(--cobalt, #0044FF) !important;
            letter-spacing: 0.14em;
        }

        .bc-title span {
            color: var(--ink-muted, #7A818E) !important;
        }

        .bc-description {
            color: var(--ink-secondary, #4B5260) !important;
            font-size: 16px;
        }

        .bc-photo {
            border-radius: var(--radius-xl, 30px);
            overflow: hidden;
            box-shadow: var(--shadow-lg);
            margin-bottom: 24px;
        }

        .bc-photo img {
            filter: saturate(0.9) contrast(1.06) !important;
        }

        .bc-photo-overlay {
            background: linear-gradient(180deg, rgba(0, 24, 92, 0.15) 0%, rgba(0, 14, 52, 0.85) 100%) !important;
        }

        .bc-strip {
            background: var(--bg-obsidian, #0B0D12) !important;
            border-radius: var(--radius-pill, 999px);
            margin-bottom: 24px;
            overflow: hidden;
        }

        .bc-manifesto {
            background: #FFFFFF !important;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-lg, 24px);
            padding: 48px 5% !important;
            margin-bottom: 24px;
            box-shadow: var(--shadow-sm);
        }

        .bc-membership {
            background: #FFFFFF !important;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-lg, 24px);
            padding: 48px 5% !important;
            box-shadow: var(--shadow-sm);
        }

        .bc-label {
            font-family: var(--font-mono, monospace);
            color: var(--cobalt, #0044FF) !important;
            letter-spacing: 0.14em;
        }

        .bc-benefit-grid {
            gap: 16px !important;
        }

        .bc-benefit {
            position: relative;
            overflow: hidden;
            background: var(--bg-canvas, #F4F5F7) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: var(--radius-md, 18px) !important;
            color: var(--ink, #0B0D12) !important;
            transition: transform 0.35s var(--ease-out), background 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.35s ease;
        }

        /* Frosted Cobalt Glass Pivot Sheen (website_animations 00:21-00:24) */
        .bc-benefit::before {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, rgba(13, 82, 255, 0.14) 0%, rgba(0, 35, 128, 0.04) 100%);
            opacity: 0;
            transform: translateY(14px) rotate(2deg);
            transition: opacity 0.35s ease, transform 0.4s var(--ease-out);
            pointer-events: none;
        }

        .bc-benefit:hover::before {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
        }

        .bc-benefit:hover {
            transform: translateY(-6px);
            border-color: var(--cobalt, #0044FF) !important;
            box-shadow: var(--shadow-md);
        }

        .bc-benefit:hover .bc-benefit-icon {
            transform: translate(3px, -3px) scale(1.1);
            color: var(--cobalt, #0044FF);
        }

        .bc-benefit-icon {
            transition: transform 0.3s var(--ease-out), color 0.25s ease;
        }

        .bc-benefit.active,
        .bc-benefit[aria-pressed="true"] {
            background: var(--cobalt-gradient, linear-gradient(145deg, #0D52FF, #002380)) !important;
            border-color: transparent !important;
            color: #FFFFFF !important;
            box-shadow: var(--shadow-cobalt);
        }

        .bc-benefit.active *,
        .bc-benefit[aria-pressed="true"] * {
            color: #FFFFFF !important;
        }

        .bc-benefit-number {
            font-family: var(--font-mono, monospace);
            color: var(--cobalt, #0044FF);
        }

        .bc-detail {
            background: var(--bg-canvas, #F4F5F7) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: var(--radius-lg, 24px) !important;
            color: var(--ink, #0B0D12) !important;
            margin-top: 24px;
        }

        .bc-detail-item {
            background: #FFFFFF !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: 14px !important;
            color: var(--ink, #0B0D12) !important;
        }

        .bc-invitation {
            background: var(--cobalt-gradient, linear-gradient(135deg, #0D52FF, #001B6B)) !important;
            border-radius: var(--radius-xl, 28px) !important;
            color: #FFFFFF !important;
            margin-top: 24px;
            box-shadow: var(--shadow-lg);
        }

        .bc-invitation-title,
        .bc-invitation p {
            color: #FFFFFF !important;
        }

        .bc-join {
            background: #FFFFFF !important;
            color: var(--ink, #0B0D12) !important;
            border-radius: 999px !important;
            border: 0 !important;
            transition: transform 0.25s var(--ease-out), background 0.25s ease;
        }

        .bc-join:hover {
            background: #E8EEFF !important;
            color: var(--cobalt, #0044FF) !important;
            transform: translateY(-2px);
        }

        .bc-join-note,
        .bc-development-note {
            color: rgba(255, 255, 255, 0.72) !important;
        }

    `;

    document.head.appendChild(style);


    // =====================================
    // INITIALISE COMMUNITY
    // =====================================

    function initialiseCommunity() {

        const community = document.querySelector(
            "section#community, section.community"
        );

        if (!community) {

            console.warn(
                "BACK'EM community section not found."
            );

            return;

        }

        community.className = "bc-community";

        if (!community.id) {
            community.id = "community";
        }

        community.innerHTML = `

            <!-- COMMUNITY INTRODUCTION -->

            <div class="bc-intro">

                <div class="bc-topline">

                    <span>
                        BACK’EM / THE MOVEMENT
                    </span>

                    <span>
                        BUILT IN INDIA
                    </span>

                </div>

                <h2 class="bc-title">

                    DIFFERENT SPORTS.<br>

                    DIFFERENT JOURNEYS.

                    <span>ONE OF US.</span>

                </h2>

                <p class="bc-description">

                    Whatever your sport.
                    Whatever your level.
                    Wherever you are in your journey.

                    You belong here.

                </p>

            </div>


            <!-- COMMUNITY PHOTOGRAPH -->

            <div class="bc-photo">

                <img
                    src="${config.image}"
                    alt="BACK’EM sporting community visual"
                    loading="lazy">

                <div class="bc-photo-overlay"></div>

                <div class="bc-photo-caption">

                    <strong>

                        BETTER.<br>
                        TOGETHER.

                    </strong>

                    <small>

                        BACK’EM / COMMUNITY VISUAL CONCEPT

                    </small>

                </div>

            </div>


            <!-- INCLUSION STRIP -->

            <div class="bc-strip">

                <span>ALL SPORTS.</span>

                <span>ALL LEVELS.</span>

                <span>ALL ATHLETES.</span>

            </div>


            <!-- MEMBERSHIP EXPERIENCE -->

            <div class="bc-membership">

                <span class="bc-label">

                    THE BACK’EM ATHLETE

                </span>

                <div class="bc-membership-header">

                    <h3 class="bc-heading">

                        BELONG TO<br>
                        SOMETHING BIGGER.

                    </h3>

                    <p class="bc-description">

                        More than a sporting community.

                        A movement shaped by the people
                        who live and breathe sport.

                        Discover the experience we are
                        building for BACK’EM Athletes.

                    </p>

                </div>


                <!-- MEMBERSHIP BENEFIT CARDS -->

                <div class="bc-benefit-grid">

                    ${benefits.map((benefit, index) => `

                        <button
                            type="button"
                            class="bc-benefit ${index === 0 ? "active" : ""}"
                            data-benefit="${index}"
                            aria-pressed="${index === 0}"
                            aria-controls="bc-detail">

                            <span class="bc-benefit-top">

                                <span
                                    class="bc-benefit-icon"
                                    aria-hidden="true">

                                    ${benefit.icon}

                                </span>

                                <span class="bc-benefit-number">

                                    ${benefit.number} / 06

                                </span>

                            </span>

                            <strong>

                                ${benefit.title}

                            </strong>

                            <span class="bc-benefit-description">

                                ${benefit.description}

                            </span>

                        </button>

                    `).join("")}

                </div>


                <!-- INTERACTIVE BENEFIT DETAILS -->

                <div
                    class="bc-detail"
                    id="bc-detail"
                    aria-live="polite">

                </div>

                <p class="bc-development-note">

                    Our membership experience is being
                    developed in phases.

                    The features above represent our
                    vision for the BACK’EM community.

                </p>

            </div>


            <!-- COMMUNITY MANIFESTO -->

            <div class="bc-manifesto">

                <span class="bc-label">

                    OUR BELIEF / OUR PURPOSE

                </span>

                <h3 class="bc-manifesto-title">

                    WE ARE NOT BUILDING A COMMUNITY
                    FOR BACK’EM.

                    <span>

                        WE ARE BUILDING BACK’EM
                        WITH THE COMMUNITY.

                    </span>

                </h3>

                <p class="bc-description">

                    Every journey matters.
                    Every voice has value.
                    Every athlete belongs.

                    Together, we can shape something
                    meaningful for the future of sport.

                </p>

            </div>


            <!-- MEMBERSHIP INVITATION -->

            <div class="bc-invitation">

                <span class="bc-label">

                    THIS IS YOUR INVITATION

                </span>

                <h3 class="bc-invitation-title">

                    DON'T JUST FOLLOW
                    THE MOVEMENT.

                    <span>

                        BE THE MOVEMENT.

                    </span>

                </h3>

                <p>

                    Become a BACK’EM Athlete.

                    Bring your passion,
                    your perspective
                    and your journey.

                    This is only the beginning.

                </p>

                <a
                    href="${config.joinLink}"
                    class="bc-join">

                    BECOME A BACK’EM ATHLETE

                    <span>↗</span>

                </a>

                <small class="bc-join-note">

                    EVERY SPORT.
                    EVERY JOURNEY.
                    EVERY ATHLETE BELONGS.

                </small>

            </div>

        `;


        // =====================================
        // INTERACTIVE MEMBERSHIP CARDS
        // =====================================

        const cards = community.querySelectorAll(
            ".bc-benefit"
        );

        const detail = community.querySelector(
            "#bc-detail"
        );


        function showBenefit(index) {

            const benefit = benefits[index];

            if (!benefit) return;

            cards.forEach((card, cardIndex) => {

                const active = cardIndex === index;

                card.classList.toggle(
                    "active",
                    active
                );

                card.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });


            detail.innerHTML = `

                <div>

                    <span class="bc-label">

                        ${benefit.number}
                        / THE MEMBERSHIP EXPERIENCE

                    </span>

                    <h3>

                        ${benefit.heading}

                    </h3>

                    <p>

                        ${benefit.detail}

                    </p>

                </div>

                <div class="bc-detail-list">

                    ${benefit.features.map(feature => `

                        <div class="bc-detail-item">

                            <span>↗</span>

                            ${feature}

                        </div>

                    `).join("")}

                </div>

            `;


            detail.classList.remove("animate");

            void detail.offsetWidth;

            detail.classList.add("animate");

        }


        cards.forEach(card => {

            card.addEventListener("click", () => {

                showBenefit(
                    Number(card.dataset.benefit)
                );

            });

        });


        // =====================================
        // IMAGE FALLBACK
        // =====================================

        const image = community.querySelector(
            ".bc-photo img"
        );

        function hideMissingImage() {

            image.style.display = "none";

            community.querySelector(
                ".bc-photo-caption small"
            ).style.display = "none";

        }

        image.addEventListener(
            "error",
            hideMissingImage
        );

        if (image.complete && !image.naturalWidth) {

            hideMissingImage();

        }


        // INITIAL BENEFIT

        showBenefit(0);

    }


    // =====================================
    // START
    // =====================================

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialiseCommunity

        );

    } else {

        initialiseCommunity();

    }

})();
