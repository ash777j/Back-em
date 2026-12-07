
(() => {

    const config = {
        registrationForm: ""
    };

    const style = document.createElement("style");

    style.textContent = `

        .bm-section {
            background: #111;
            color: #fff;
            padding: 85px 6% !important;
            text-align: left;
        }

        .bm-section * {
            box-sizing: border-box;
        }

        .bm-topline {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            font-size: 10px;
            letter-spacing: 2px;
            color: #999;
            margin-bottom: 40px;
        }

        .bm-layout {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: start;
        }

        .bm-section .bm-title {
            font-size: clamp(45px, 6vw, 95px);
            font-weight: 900;
            font-style: italic;
            line-height: .95;
            letter-spacing: -.055em;
            color: #fff;
            margin: 0 0 25px;
        }

        .bm-title span {
            display: block;
            color: #888;
            margin-top: 15px;
        }

        .bm-description {
            font-size: 15px;
            line-height: 1.8;
            color: #bbb;
            max-width: 450px;
        }

        .bm-benefits {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-top: 35px;
        }

        .bm-benefit {
            background: #1b1b1b;
            border: 1px solid #333;
            padding: 22px;
        }

        .bm-benefit-icon {
            display: block;
            font-size: 32px;
            color: #aaa;
            margin-bottom: 20px;
        }

        .bm-benefit strong {
            display: block;
            font-size: 15px;
            font-weight: 900;
            font-style: italic;
            color: #fff;
            margin-bottom: 10px;
        }

        .bm-benefit small {
            display: block;
            font-size: 12px;
            line-height: 1.6;
            color: #999;
        }

        .bm-label {
            display: block;
            font-size: 10px;
            letter-spacing: 1.5px;
            font-weight: 700;
            color: #888;
            margin-bottom: 12px;
        }

        .bm-note {
            font-size: 11px;
            color: #999;
            line-height: 1.7;
            margin-top: 25px;
        }

        /* REGISTRATION PANEL */

        .bm-panel {
            background: #eeede8;
            color: #111;
            padding: 35px;
            min-width: 0;
        }

        .bm-panel-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            margin-bottom: 25px;
        }

        .bm-brand {
            font-size: 24px;
            font-weight: 900;
            font-style: italic;
            letter-spacing: -1px;
        }

        .bm-panel-tag {
            font-size: 9px;
            color: #777;
            letter-spacing: 1px;
        }

        .bm-progress {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 6px;
            margin-bottom: 30px;
        }

        .bm-progress-item {
            border-top: 3px solid #ccc;
            padding-top: 10px;
            font-size: 9px;
            font-weight: 700;
            color: #777;
        }

        .bm-progress-item.active {
            border-color: #111;
            color: #111;
        }

        .bm-progress-item.complete {
            border-color: #555;
            color: #555;
        }

        .bm-panel .bm-step-title {
            font-size: clamp(28px, 4vw, 44px);
            font-weight: 900;
            font-style: italic;
            line-height: 1;
            letter-spacing: -.04em;
            color: #111;
            margin: 0 0 15px;
        }

        .bm-step-description {
            color: #666;
            font-size: 13px;
            line-height: 1.7;
            margin-bottom: 25px;
        }

        .bm-field {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 20px;
        }

        .bm-field label,
        .bm-field legend {
            color: #111;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: .7px;
        }

        .bm-field input,
        .bm-field select,
        .bm-field textarea {
            display: block;
            width: 100%;
            min-width: 0;
            padding: 15px;
            background: #f8f7f3;
            border: 1px solid #bbb;
            border-radius: 0;
            color: #111;
            font-family: inherit;
            font-size: 14px;
            outline-offset: 3px;
        }

        .bm-field textarea {
            min-height: 110px;
            resize: vertical;
        }

        .bm-field input:focus,
        .bm-field select:focus,
        .bm-field textarea:focus {
            outline: 2px solid #555;
        }

        .bm-field-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
        }

        .bm-fieldset {
            padding: 0;
            margin: 0 0 20px;
            border: 0;
        }

        .bm-fieldset legend {
            font-size: 11px;
            font-weight: 800;
            margin-bottom: 15px;
        }

        /* INTEREST SELECTION */

        .bm-interests {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }

        .bm-interest {
            position: relative;
            display: flex;
            cursor: pointer;
        }

        .bm-interest input {
            position: absolute;
            opacity: 0;
            width: 1px;
            height: 1px;
        }

        /* Direct child only, so the wrapped "athlete" word is never boxed */
        .bm-interest > span {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            min-height: 52px;
            padding: 12px 16px;
            border: 0;
            font-size: 13px;
            font-weight: 700;
            line-height: 1.3;
            text-align: center;
            color: #555;
        }

        .bm-interest input:checked + span {
            color: #fff;
        }

        .bm-interest input:focus-visible + span {
            outline: 2px solid #555;
            outline-offset: 3px;
            border-radius: 999px;
        }

        /* PARENT / GUARDIAN PERMISSION */

        .bm-parent {
            margin: 0 0 20px;
            padding: 18px;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-left: 3px solid var(--cobalt, #0044FF);
            border-radius: 14px;
            background: var(--cobalt-tint, rgba(0, 68, 255, 0.06));
        }

        .bm-parent[hidden] {
            display: none;
        }

        .bm-parent-note {
            margin: 0 0 16px;
            font-size: 13px;
            line-height: 1.6;
            color: #333;
        }

        .bm-parent .bm-consent {
            margin: 4px 0 0;
        }

        /* CONSENT */

        .bm-consent {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            font-size: 12px;
            line-height: 1.7;
            color: #555;
            margin: 18px 0;
        }

        .bm-consent input {
            flex-shrink: 0;
            width: 17px;
            height: 17px;
            accent-color: #111;
            margin-top: 3px;
        }

        .bm-privacy {
            border: 1px solid #bbb;
            padding: 15px;
            font-size: 11px;
            color: #666;
            line-height: 1.7;
            margin: 20px 0;
        }

        .bm-privacy summary {
            color: #111;
            font-weight: 700;
            cursor: pointer;
        }

        /* BUTTONS */

        .bm-actions {
            display: flex;
            gap: 10px;
            margin-top: 25px;
        }

        .bm-button {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            flex: 1;
            border: 1px solid #111;
            background: #111;
            color: #fff;
            padding: 18px;
            font-family: inherit;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: .8px;
            cursor: pointer;
        }

        .bm-button:hover {
            background: #333;
        }

        .bm-back {
            flex: 0 0 auto;
            background: transparent;
            color: #111;
            border-color: #bbb;
        }

        .bm-back:hover {
            background: #ddd;
        }

        .bm-panel button:focus-visible,
        .bm-panel a:focus-visible {
            outline: 2px solid #777;
            outline-offset: 4px;
        }

        .bm-error {
            color: #a22222;
            font-size: 12px;
            line-height: 1.6;
            margin-top: 15px;
        }

        .bm-preview-notice {
            border: 1px solid #bbb;
            padding: 13px;
            margin-bottom: 25px;
            font-size: 11px;
            line-height: 1.7;
            color: #555;
        }

        /* MEMBERSHIP CARD */

        .bm-membership-card {
            position: relative;
            overflow: hidden;
            min-height: 245px;
            padding: 25px;
            margin: 25px 0;
            background: linear-gradient(
                135deg,
                #080808,
                #303030,
                #111
            );
            color: #fff;
            border-radius: 12px;
        }

        .bm-card-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
        }

        .bm-card-logo {
            font-size: 32px;
            font-weight: 900;
            font-style: italic;
            letter-spacing: -2px;
        }

        .bm-card-preview {
            font-size: 9px;
            color: #bbb;
            letter-spacing: 1px;
        }

        .bm-card-watermark {
            position: absolute;
            right: -15px;
            bottom: 0;
            font-size: 180px;
            font-weight: 900;
            font-style: italic;
            color: rgba(255,255,255,.04);
            pointer-events: none;
        }

        .bm-card-name {
            position: relative;
            font-size: 25px;
            font-weight: 900;
            font-style: italic;
            overflow-wrap: anywhere;
            margin-top: 45px;
        }

        .bm-card-sport {
            font-size: 11px;
            letter-spacing: 2px;
            color: #aaa;
            margin-top: 8px;
        }

        .bm-card-bottom {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            border-top: 1px solid #555;
            padding-top: 20px;
            margin-top: 25px;
            font-size: 9px;
            color: #bbb;
        }

        .bm-success-description {
            font-size: 13px;
            line-height: 1.8;
            color: #666;
        }

        .bm-bottomline {
            display: flex;
            justify-content: space-between;
            gap: 20px;
            border-top: 1px solid #444;
            padding-top: 25px;
            margin-top: 60px;
            color: #888;
            font-size: 10px;
            letter-spacing: 1.5px;
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {

            .bm-layout {
                grid-template-columns: 1fr;
                gap: 40px;
            }

        }

        @media (max-width: 600px) {

            .bm-section {
                padding: 50px 5% !important;
            }

            .bm-panel {
                padding: 22px;
            }

            .bm-field-row {
                grid-template-columns: 1fr;
                gap: 0;
            }

            .bm-benefit {
                padding: 16px;
            }

            .bm-benefit strong {
                font-size: 13px;
            }

            .bm-bottomline {
                flex-direction: column;
            }

            .bm-topline {
                font-size: 9px;
                letter-spacing: 1px;
            }

        }

        /* =====================================
           REFERENCE COBALT & OFF-WHITE THEME
        ===================================== */

        .bm-section {
            max-width: 1344px;
            margin: 24px auto 72px;
            background:
                radial-gradient(circle at 80% 25%, rgba(26, 92, 255, 0.55) 0%, transparent 50%),
                linear-gradient(135deg, #0038DB 0%, #001B6B 58%, #070B14 100%) !important;
            color: #FFFFFF !important;
            border-radius: var(--radius-xl, 30px);
            padding: 64px 5% !important;
            box-shadow: var(--shadow-lg);
            overflow: hidden;
        }

        .bm-topline {
            font-family: var(--font-mono, monospace);
            color: rgba(255, 255, 255, 0.72) !important;
            letter-spacing: 0.14em;
        }

        .bm-title {
            color: #FFFFFF !important;
        }

        .bm-title span {
            color: rgba(255, 255, 255, 0.6) !important;
        }

        .bm-description {
            color: rgba(255, 255, 255, 0.85) !important;
        }

        .bm-benefit {
            background: rgba(255, 255, 255, 0.08) !important;
            border: 1px solid rgba(255, 255, 255, 0.16) !important;
            border-radius: var(--radius-md, 18px) !important;
            color: #FFFFFF !important;
            backdrop-filter: blur(10px);
        }

        .bm-benefit p,
        .bm-benefit strong {
            color: #FFFFFF !important;
        }

        .bm-benefit-icon {
            color: #8FB3FF !important;
        }

        .bm-panel {
            background: #FFFFFF !important;
            color: var(--ink, #0B0D12) !important;
            border: 0 !important;
            border-radius: var(--radius-xl, 26px) !important;
            box-shadow: 0 24px 56px rgba(0, 10, 42, 0.35);
        }

        .bm-panel-header {
            border-bottom: 1px solid var(--border-subtle, #E2E5EB) !important;
        }

        .bm-panel-tag {
            color: var(--cobalt, #0044FF) !important;
            font-family: var(--font-mono, monospace);
        }

        .bm-progress-item {
            border-radius: 999px !important;
            background: var(--bg-canvas, #F4F5F7) !important;
            color: var(--ink-muted, #7A818E) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
        }

        .bm-progress-item.active {
            background: var(--bg-obsidian, #0B0D12) !important;
            border-color: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
        }

        /* Centre the label inside each step pill */
        .bm-progress-item {
            display: flex !important;
            align-items: center;
            justify-content: center;
            min-width: 0;
            height: 44px;
            padding: 0 12px !important;
            box-sizing: border-box;
            text-align: center;
            font-family: var(--font-mono, monospace);
            font-size: clamp(9px, 1.1vw, 11px) !important;
            font-weight: 700;
            letter-spacing: 0.08em;
            line-height: 1;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .bm-step-title {
            color: var(--ink, #0B0D12) !important;
        }

        .bm-step-description,
        .bm-privacy,
        .bm-note {
            color: var(--ink-secondary, #4B5260) !important;
        }

        .bm-field input,
        .bm-field select,
        .bm-field textarea {
            background: var(--bg-canvas, #F4F5F7) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: 14px !important;
            color: var(--ink, #0B0D12) !important;
            padding: 13px 16px !important;
        }

        .bm-field input:focus,
        .bm-field select:focus,
        .bm-field textarea:focus {
            border-color: var(--cobalt, #0044FF) !important;
            background: #FFFFFF !important;
        }

        .bm-interests {
            gap: 10px !important;
        }

        .bm-interest {
            border-radius: 999px !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            background: #FFFFFF !important;
            color: var(--ink, #0B0D12) !important;
            transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }

        .bm-interest:hover {
            border-color: var(--cobalt, #0044FF) !important;
            background: var(--cobalt-tint, rgba(0, 68, 255, 0.08)) !important;
        }

        .bm-interest:has(input:checked) {
            background: var(--cobalt, #0044FF) !important;
            border-color: var(--cobalt, #0044FF) !important;
        }

        .bm-interest:has(input:checked) > span {
            color: #FFFFFF !important;
        }

        @media (max-width: 420px) {
            .bm-interests {
                grid-template-columns: 1fr !important;
            }
        }

        .bm-button {
            background: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
            border-radius: 999px !important;
            border: 0 !important;
            padding: 14px 26px !important;
            transition: transform 0.25s var(--ease-out), background 0.25s ease;
        }

        .bm-button:hover {
            background: var(--cobalt, #0044FF) !important;
            transform: translateY(-2px);
        }

        .bm-back {
            border-radius: 999px !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            color: var(--ink, #0B0D12) !important;
        }

        .bm-membership-card {
            background: var(--cobalt-gradient, linear-gradient(135deg, #0D52FF 0%, #001B6B 100%)) !important;
            border-radius: var(--radius-lg, 22px) !important;
            color: #FFFFFF !important;
            border: 1px solid rgba(255, 255, 255, 0.2) !important;
            box-shadow: var(--shadow-cobalt);
        }

        .bm-bottomline {
            border-top: 1px solid rgba(255, 255, 255, 0.16) !important;
            color: rgba(255, 255, 255, 0.72) !important;
        }

        .bm-preview-notice {
            background: rgba(255, 255, 255, 0.12) !important;
            border: 1px solid rgba(255, 255, 255, 0.2) !important;
            border-radius: 14px !important;
            color: #FFFFFF !important;
        }

        /* FLOATING TILTED GLASS CARD (website_animations 00:29-00:31) */

        .bm-intro {
            position: relative;
        }

        .bm-floating-glass {
            display: inline-flex;
            flex-direction: column;
            gap: 4px;
            margin-top: 22px;
            padding: 16px 22px;
            border-radius: 18px;
            background: rgba(255, 255, 255, 0.14);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border: 1px solid rgba(255, 255, 255, 0.28);
            color: #FFFFFF;
            box-shadow: 0 20px 44px rgba(0, 12, 48, 0.35);
            transform: rotate(-3deg);
            transition: transform 0.35s var(--ease-out);
        }

        .bm-floating-glass:hover {
            transform: rotate(0deg) translateY(-4px);
        }

        .bm-floating-glass small {
            font-family: var(--font-mono, monospace);
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 0.14em;
            color: rgba(255, 255, 255, 0.72);
        }

        .bm-floating-glass strong {
            font-size: 14px;
            font-weight: 700;
            color: #FFFFFF;
        }

        @media (max-width: 768px) {
            .bm-section {
                margin: 16px 4% 48px;
                padding: 40px 5% !important;
                border-radius: 22px;
            }
        }


        /* MOBILE UI IMAGE (replaces the registration form panel) */

        .bm-panel.bm-mobile-ui {
            background: transparent !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            padding: 0 !important;
            display: flex;
            justify-content: center;
            align-items: flex-start;
        }

        .bm-mobile-ui img {
            display: block;
            width: 100%;
            max-width: 420px;
            height: auto;
        }

    `;

    document.head.appendChild(style);


    // =====================================
    // INITIALISE MEMBERSHIP
    // =====================================

    function initialiseMembership() {

        let section = document.querySelector(
            "section#join, section.join, section#membership"
        );

        if (!section) {

            section = document.createElement("section");

            const footer = document.querySelector("footer");

            if (footer) {
                footer.before(section);
            } else {
                document.body.appendChild(section);
            }

        }

        section.id = "join";
        section.className = "bm-section";

        const data = {
            name: "",
            email: "",
            city: "",
            state: "",
            sport: "",
            level: "",
            experience: "",
            ambition: "",
            interests: [],
            ageGroup: "",
            parentName: "",
            parentEmail: "",
            parentConsent: false,
            privacyConsent: false,
            updatesConsent: false
        };

        const interests = [
            "Training & mindset",
            "Community connections",
            "Challenges & events",
            "Athlete stories",
            "Training knowledge",
            "Product development",
            "Gear & innovation",
            "Unfiltered"
        ];

        let step = 0;

        section.innerHTML = `

            <div class="bm-topline">
                <span>BACK’EM / MEMBERSHIP</span>
                <span>BUILT FOR ATHLETES</span>
            </div>

            <div class="bm-layout">

                <div class="bm-intro">

                    <span class="bm-label">
                        THE NEXT CHAPTER STARTS HERE
                    </span>

                    <h2 class="bm-title">

                        YOU ARE
                        AN ATHLETE.

                        <span>
                            NOW FIND
                            YOUR PEOPLE.
                        </span>

                    </h2>

                    <p class="bm-description">

                        Different sports.
                        Different ambitions.
                        One community.

                        Become part of a movement
                        that understands the athlete
                        beyond the scoreboard.

                    </p>

                    <div class="bm-floating-glass">
                        <small>BACK’EM / INDIA</small>
                        <strong>Free Community Membership · Every Sport</strong>
                    </div>

                    <div class="bm-benefits">

                        <div class="bm-benefit">

                            <span class="bm-benefit-icon">
                                ◎
                            </span>

                            <strong>YOUR IDENTITY.</strong>

                            <small>
                                Your sport. Your story.
                                Your athlete identity.
                            </small>

                        </div>

                        <div class="bm-benefit">

                            <span class="bm-benefit-icon">
                                ↗
                            </span>

                            <strong>YOUR GROWTH.</strong>

                            <small>
                                Goals, challenges and
                                personal progress.
                            </small>

                        </div>

                        <div class="bm-benefit">

                            <span class="bm-benefit-icon">
                                ∞
                            </span>

                            <strong>YOUR COMMUNITY.</strong>

                            <small>
                                Connect through a
                                shared love of sport.
                            </small>

                        </div>

                        <div class="bm-benefit">

                            <span class="bm-benefit-icon">
                                ≋
                            </span>

                            <strong>YOUR VOICE.</strong>

                            <small>
                                Help shape the future
                                of BACK’EM.
                            </small>

                        </div>

                    </div>

                    <p class="bm-note">

                        Our membership experiences
                        are being developed in phases.

                        The Founding 20 remains a
                        separate, invitation-only initiative.

                    </p>

                </div>

                <div class="bm-panel bm-mobile-ui">

                    <img
                        src="mobile1-ui.png"
                        alt="BACK’EM membership on mobile"
                        loading="lazy">

                </div>

            </div>

            <div class="bm-bottomline">

                <span>
                    EVERY SPORT. EVERY LEVEL.
                    EVERY ATHLETE.
                </span>

                <span>
                    FOR THE ATHLETE IN YOU.
                </span>

            </div>

        `;


    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseMembership
        );

    } else {

        initialiseMembership();

    }

})();
