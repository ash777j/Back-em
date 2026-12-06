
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

                <div class="bm-panel">

                    <div class="bm-panel-header">

                        <span class="bm-brand">
                            BACK’EM
                        </span>

                        <span class="bm-panel-tag">
                            ATHLETE MEMBERSHIP
                        </span>

                    </div>

                    <div
                        class="bm-progress"
                        id="bm-progress">
                    </div>

                    <div id="bm-content"></div>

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

        const content = section.querySelector(
            "#bm-content"
        );

        const progress = section.querySelector(
            "#bm-progress"
        );


        // =====================================
        // STEP PROGRESS
        // =====================================

        function updateProgress() {

            const labels = [
                "01 / IDENTITY",
                "02 / SPORT",
                "03 / JOURNEY"
            ];

            progress.innerHTML = labels.map(
                (label, index) => `

                    <div class="bm-progress-item
                        ${index === step ? "active" : ""}
                        ${index < step ? "complete" : ""}">

                        ${label}

                    </div>

                `
            ).join("");

        }


        // =====================================
        // RESTORE ENTERED VALUES
        // =====================================

        function restoreValues() {

            content.querySelectorAll(
                "[data-field]"
            ).forEach(field => {

                const key = field.dataset.field;

                if (field.type === "checkbox") {

                    field.checked = Boolean(data[key]);

                } else {

                    field.value = data[key] || "";

                }

            });

            content.querySelectorAll(
                "[data-interest]"
            ).forEach(field => {

                field.checked = data.interests.includes(
                    field.dataset.interest
                );

            });

        }


        // =====================================
        // SAVE CURRENT STEP
        // =====================================

        function saveValues() {

            content.querySelectorAll(
                "[data-field]"
            ).forEach(field => {

                const key = field.dataset.field;

                data[key] = field.type === "checkbox"
                    ? field.checked
                    : field.value.trim();

            });

            const selected = content.querySelectorAll(
                "[data-interest]"
            );

            if (selected.length) {

                data.interests = Array.from(selected)
                    .filter(field => field.checked)
                    .map(field => field.dataset.interest);

            }

        }


        // =====================================
        // REGISTRATION STEPS
        // =====================================

        function renderStep() {

            updateProgress();

            let fields = "";

            if (step === 0) {

                fields = `

                    <h3 class="bm-step-title">
                        YOUR IDENTITY.
                    </h3>

                    <p class="bm-step-description">
                        Every sporting journey
                        begins with a person.
                    </p>

                    <div class="bm-preview-notice">

                        REGISTRATION PREVIEW —
                        Please use fictional details.
                        No information entered here
                        is submitted or stored.

                    </div>

                    <div class="bm-field">

                        <label for="bm-name">
                            FULL NAME *
                        </label>

                        <input
                            id="bm-name"
                            data-field="name"
                            type="text"
                            maxlength="80"
                            placeholder="Your name"
                            required>

                    </div>

                    <div class="bm-field">

                        <label for="bm-email">
                            EMAIL ADDRESS *
                        </label>

                        <input
                            id="bm-email"
                            data-field="email"
                            type="email"
                            maxlength="150"
                            placeholder="athlete@example.com"
                            required>

                    </div>

                    <div class="bm-field-row">

                        <div class="bm-field">

                            <label for="bm-city">
                                CITY *
                            </label>

                            <input
                                id="bm-city"
                                data-field="city"
                                type="text"
                                maxlength="80"
                                placeholder="Your city"
                                required>

                        </div>

                        <div class="bm-field">

                            <label for="bm-state">
                                STATE / REGION *
                            </label>

                            <input
                                id="bm-state"
                                data-field="state"
                                type="text"
                                maxlength="80"
                                placeholder="Your state"
                                required>

                        </div>

                    </div>

                    <div class="bm-field">

                        <label for="bm-age-group">
                            YOUR AGE *
                        </label>

                        <select
                            id="bm-age-group"
                            data-field="ageGroup"
                            required>

                            <option value="">Select one</option>
                            <option value="adult">I am 18 years or older</option>
                            <option value="minor">I am under 18</option>

                        </select>

                    </div>

                    <div class="bm-parent" id="bm-parent" hidden>

                        <p class="bm-parent-note">
                            Because you are under 18, we need a parent
                            or guardian's permission before you can join.
                        </p>

                        <div class="bm-field">

                            <label for="bm-parent-name">
                                PARENT / GUARDIAN NAME *
                            </label>

                            <input
                                id="bm-parent-name"
                                data-field="parentName"
                                type="text"
                                maxlength="80"
                                autocomplete="off"
                                placeholder="Parent or guardian's full name">

                        </div>

                        <div class="bm-field">

                            <label for="bm-parent-email">
                                PARENT / GUARDIAN EMAIL *
                            </label>

                            <input
                                id="bm-parent-email"
                                data-field="parentEmail"
                                type="email"
                                maxlength="120"
                                autocomplete="off"
                                placeholder="parent@example.com">

                        </div>

                        <label class="bm-consent">

                            <input
                                type="checkbox"
                                id="bm-parent-consent"
                                data-field="parentConsent">

                            <span>
                                I am this person's parent or legal guardian,
                                and I give permission for them to join
                                the BACK’EM community.
                            </span>

                        </label>

                    </div>

                `;

            }


            if (step === 1) {

                fields = `

                    <h3 class="bm-step-title">
                        YOUR SPORT.
                    </h3>

                    <p class="bm-step-description">

                        Every sport belongs here.
                        Tell us about yours.

                    </p>

                    <div class="bm-field">

                        <label for="bm-sport">
                            PRIMARY SPORT *
                        </label>

                        <select
                            id="bm-sport"
                            data-field="sport"
                            required>

                            <option value="">
                                Select your sport
                            </option>

                            ${[
                                "Athletics",
                                "Running",
                                "Cricket",
                                "Football",
                                "Badminton",
                                "Basketball",
                                "Tennis",
                                "Swimming",
                                "Cycling",
                                "Volleyball",
                                "Hockey",
                                "Kabaddi",
                                "Table Tennis",
                                "Combat Sports",
                                "Strength Training",
                                "Fitness",
                                "Multi-sport",
                                "Other"
                            ].map(sport => `
                                <option value="${sport}">
                                    ${sport}
                                </option>
                            `).join("")}

                        </select>

                    </div>

                    <div class="bm-field">

                        <label for="bm-level">
                            SPORTING LEVEL *
                        </label>

                        <select
                            id="bm-level"
                            data-field="level"
                            required>

                            <option value="">
                                Select your level
                            </option>

                            <option>Beginner</option>
                            <option>Recreational</option>
                            <option>School / College</option>
                            <option>Club / Academy</option>
                            <option>District Level</option>
                            <option>State Level</option>
                            <option>National Level</option>
                            <option>International Level</option>
                            <option>Professional</option>
                            <option>Returning Athlete</option>

                        </select>

                    </div>

                    <div class="bm-field">

                        <label for="bm-experience">
                            SPORTING EXPERIENCE *
                        </label>

                        <select
                            id="bm-experience"
                            data-field="experience"
                            required>

                            <option value="">
                                Select experience
                            </option>

                            <option>Just getting started</option>
                            <option>Less than 1 year</option>
                            <option>1 - 3 years</option>
                            <option>3 - 5 years</option>
                            <option>5 - 10 years</option>
                            <option>More than 10 years</option>

                        </select>

                    </div>

                `;

            }


            if (step === 2) {

                fields = `

                    <h3 class="bm-step-title">
                        YOUR JOURNEY.
                    </h3>

                    <p class="bm-step-description">

                        Where you want to go matters
                        just as much as where you are.

                    </p>

                    <div class="bm-field">

                        <label for="bm-ambition">
                            YOUR SPORTING AMBITION
                            (OPTIONAL)
                        </label>

                        <textarea
                            id="bm-ambition"
                            data-field="ambition"
                            maxlength="500"
                            placeholder="What would you like to achieve?"></textarea>

                    </div>

                    <fieldset class="bm-fieldset">

                        <legend>
                            WHAT INTERESTS YOU?
                            (OPTIONAL)
                        </legend>

                        <div class="bm-interests">

                            ${interests.map(interest => `

                                <label class="bm-interest">

                                    <input
                                        type="checkbox"
                                        data-interest="${interest}">

                                    <span>
                                        ${interest}
                                    </span>

                                </label>

                            `).join("")}

                        </div>

                    </fieldset>

                    <details class="bm-privacy">

                        <summary>
                            YOUR DATA & PRIVACY
                        </summary>

                        <p>

                            This is a registration
                            interface demonstration.

                            Your information remains
                            temporarily in this page
                            and is cleared when you
                            refresh or reset it.

                            It is not submitted to
                            BACK’EM.

                        </p>

                        <p>

                            Before live registration,
                            BACK’EM will provide a
                            complete privacy notice
                            explaining how membership
                            information is used,
                            retained and protected.

                        </p>

                    </details>

                    <label class="bm-consent">

                        <input
                            type="checkbox"
                            data-field="privacyConsent"
                            required>

                        <span>

                            I understand that this
                            is a demonstration and
                            not an actual membership
                            registration.

                        </span>

                    </label>

                    <label class="bm-consent">

                        <input
                            type="checkbox"
                            data-field="updatesConsent">

                        <span>

                            I would be interested in
                            receiving future BACK’EM
                            community, event and
                            product launch updates.

                            (Optional preference preview.)

                        </span>

                    </label>

                `;

            }


            content.innerHTML = `

                <form id="bm-form">

                    ${fields}

                    <div
                        class="bm-error"
                        id="bm-error"
                        role="alert">
                    </div>

                    <div class="bm-actions">

                        ${step > 0 ? `

                            <button
                                type="button"
                                class="bm-button bm-back"
                                id="bm-back">

                                ← BACK

                            </button>

                        ` : ""}

                        <button
                            type="submit"
                            class="bm-button">

                            ${step === 2
                                ? "PREVIEW MY MEMBERSHIP"
                                : "CONTINUE"}

                            <span>↗</span>

                        </button>

                    </div>

                </form>

            `;

            restoreValues();

            // Show parent / guardian fields only for under-18 members
            const ageSelect = content.querySelector("#bm-age-group");
            const parentBox = content.querySelector("#bm-parent");

            if (ageSelect && parentBox) {

                const parentFields = parentBox.querySelectorAll(
                    "#bm-parent-name, #bm-parent-email, #bm-parent-consent"
                );

                const syncParent = () => {

                    const isMinor = ageSelect.value === "minor";

                    parentBox.hidden = !isMinor;

                    parentFields.forEach(field => {
                        field.required = isMinor;
                    });

                };

                ageSelect.addEventListener("change", syncParent);

                syncParent();

            }

            const form = content.querySelector("#bm-form");

            form.addEventListener("submit", event => {

                event.preventDefault();

                saveValues();

                const requiredFields = content.querySelectorAll(
                    "input[required]:not([type='checkbox'])"
                );

                for (const field of requiredFields) {

                    if (!field.value.trim()) {

                        field.setCustomValidity(
                            "Please complete this field."
                        );

                        field.reportValidity();

                        field.setCustomValidity("");

                        return;

                    }

                }

                if (!form.reportValidity()) return;

                if (step < 2) {

                    step++;

                    renderStep();

                    focusStep();

                } else {

                    showMembershipPreview();

                }

            });

            const back = content.querySelector("#bm-back");

            if (back) {

                back.addEventListener("click", () => {

                    saveValues();

                    step--;

                    renderStep();

                    focusStep();

                });

            }

        }


        function focusStep() {

            const heading = content.querySelector(
                ".bm-step-title"
            );

            if (heading) {

                heading.tabIndex = -1;

                heading.focus({
                    preventScroll: true
                });

            }

        }


        // =====================================
        // MEMBERSHIP CARD PREVIEW
        // =====================================

        function showMembershipPreview() {

            step = 3;

            updateProgress();

            content.innerHTML = `

                <span class="bm-label">
                    YOUR MEMBERSHIP PREVIEW
                </span>

                <h3 class="bm-step-title">

                    THIS IS
                    YOUR COMMUNITY.

                </h3>

                <p class="bm-success-description">

                    Imagine your own identity
                    within the BACK’EM community.

                    Your sporting journey.
                    Your ambitions.
                    Your people.

                </p>

                <div class="bm-membership-card">

                    <div class="bm-card-top">

                        <span class="bm-card-logo">
                            BACK’EM
                        </span>

                        <span class="bm-card-preview">
                            PREVIEW
                        </span>

                    </div>

                    <div
                        class="bm-card-watermark"
                        aria-hidden="true">

                        B

                    </div>

                    <div
                        class="bm-card-name"
                        id="bm-card-name">
                    </div>

                    <div
                        class="bm-card-sport"
                        id="bm-card-sport">
                    </div>

                    <div class="bm-card-bottom">

                        <span>ATHLETE COMMUNITY</span>

                        <span>MEMBERSHIP CONCEPT</span>

                    </div>

                </div>

                <div class="bm-preview-notice">

                    PREVIEW COMPLETE.

                    No account has been created.
                    No membership ID has been issued.
                    Your details have not been submitted.

                </div>

                <div id="bm-live-registration"></div>

                <button
                    type="button"
                    class="bm-button"
                    id="bm-reset">

                    START AGAIN

                    <span>↻</span>

                </button>

            `;

            content.querySelector(
                "#bm-card-name"
            ).textContent = data.name.toUpperCase();

            content.querySelector(
                "#bm-card-sport"
            ).textContent = data.sport.toUpperCase();

            const liveContainer = content.querySelector(
                "#bm-live-registration"
            );

            if (config.registrationForm) {

                try {

                    const url = new URL(
                        config.registrationForm
                    );

                    if (url.protocol === "https:") {

                        const link = document.createElement("a");

                        link.href = url.href;
                        link.target = "_blank";
                        link.rel = "noopener noreferrer";
                        link.className = "bm-button";
                        link.style.marginBottom = "15px";
                        link.style.textDecoration = "none";

                        link.textContent =
                            "OPEN OFFICIAL REGISTRATION ↗";

                        liveContainer.appendChild(link);

                    }

                } catch (error) {

                    console.warn(
                        "Invalid registration form URL."
                    );

                }

            }

            content.querySelector(
                "#bm-reset"
            ).addEventListener("click", () => {

                Object.keys(data).forEach(key => {

                    if (Array.isArray(data[key])) {

                        data[key] = [];

                    } else if (
                        typeof data[key] === "boolean"
                    ) {

                        data[key] = false;

                    } else {

                        data[key] = "";

                    }

                });

                step = 0;

                renderStep();

                focusStep();

            });

            focusStep();

        }

        renderStep();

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
