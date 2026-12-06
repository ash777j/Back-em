(() => {

    // BACK'EM — THE UNSEEN ATHLETE

    const config = {
        image: "unseen-athlete.jpg",
        joinLink: "#join",

        // Add the nomination Google Form link later.
        nominationForm: ""
    };


    // =====================================
    // STYLING
    // =====================================

    const style = document.createElement("style");

    style.textContent = `

        .bu-section {
            background: #111;
            color: white;
            padding: 0 !important;
            text-align: left;
            overflow: hidden;
        }

        .bu-section * {
            box-sizing: border-box;
        }

        .bu-hero {
            position: relative;
            min-height: 650px;
            display: flex;
            align-items: center;
            overflow: hidden;
            background: #181818;
        }

        .bu-hero img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: grayscale(100%);
        }

        .bu-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(
                90deg,
                rgba(0,0,0,.94),
                rgba(0,0,0,.60),
                rgba(0,0,0,.15)
            );
        }

        .bu-hero-content {
            position: relative;
            z-index: 1;
            width: 100%;
            padding: 65px 6%;
        }

        .bu-topline {
            display: flex;
            justify-content: space-between;
            gap: 20px;
            margin-bottom: 60px;
            color: #bbb;
            font-size: 10px;
            letter-spacing: 2px;
        }

        .bu-section .bu-title {
            color: white;
            font-size: clamp(55px, 10vw, 150px);
            font-weight: 900;
            font-style: italic;
            line-height: .85;
            letter-spacing: -.06em;
            margin: 0 0 35px;
        }

        .bu-title span {
            display: block;
            color: #aaa;
        }

        .bu-section .bu-subtitle {
            color: white;
            font-size: clamp(20px, 3vw, 38px);
            font-weight: 900;
            font-style: italic;
            line-height: 1.2;
            max-width: 650px;
            margin: 0 0 25px;
        }

        .bu-description {
            color: #ccc;
            font-size: 14px;
            line-height: 1.9;
            max-width: 550px;
        }

        .bu-image-note {
            display: block;
            color: #aaa;
            font-size: 9px;
            letter-spacing: 1px;
            margin-top: 40px;
        }

        .bu-manifesto {
            padding: 50px 6%;
            border-top: 1px solid #444;
            border-bottom: 1px solid #444;
        }

        .bu-manifesto strong {
            display: block;
            color: white;
            font-size: clamp(25px, 4vw, 60px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.04em;
            line-height: 1.1;
        }

        .bu-manifesto span {
            color: #888;
        }


        /* PARTICIPATION SECTION */

        .bu-participation {
            padding: 75px 6%;
        }

        .bu-label {
            display: block;
            color: #999;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 2px;
            margin-bottom: 25px;
        }

        .bu-section .bu-heading {
            color: white;
            font-size: clamp(35px, 5vw, 75px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.04em;
            line-height: 1;
            margin: 0 0 30px;
        }

        .bu-participation-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-top: 40px;
        }

        .bu-card {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            background: #1a1a1a;
            border: 1px solid #444;
            padding: 40px;
        }

        .bu-card-number {
            color: #777;
            font-size: 45px;
            font-weight: 900;
            font-style: italic;
            margin-bottom: 30px;
        }

        .bu-section .bu-card h3 {
            color: white;
            font-size: clamp(28px, 4vw, 50px);
            font-weight: 900;
            font-style: italic;
            line-height: 1;
            letter-spacing: -.035em;
            margin: 0 0 25px;
        }

        .bu-card p {
            color: #bbb;
            font-size: 14px;
            line-height: 1.8;
            margin: 0 0 30px;
        }

        .bu-button {
            display: inline-flex;
            justify-content: space-between;
            align-items: center;
            gap: 20px;
            width: 100%;
            padding: 20px;
            border: 1px solid #eeede8;
            background: #eeede8;
            color: #111;
            font-family: inherit;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1px;
            text-decoration: none;
            text-align: left;
            cursor: pointer;
            margin-top: auto;
            transition: background .2s;
        }

        .bu-button:hover {
            background: #bbb;
            color: #111;
        }

        .bu-button-outline {
            background: transparent;
            color: white;
            border-color: #777;
        }

        .bu-button-outline:hover {
            background: #333;
            color: white;
        }

        .bu-button span {
            font-size: 20px;
        }

        .bu-card-note {
            color: #999;
            font-size: 11px;
            line-height: 1.7;
            margin-top: 20px;
        }


        /* HOW IT WORKS */

        .bu-process {
            padding: 0 6% 75px;
        }

        .bu-process-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            border-top: 1px solid #444;
            border-bottom: 1px solid #444;
        }

        .bu-step {
            padding: 35px 25px;
            border-right: 1px solid #444;
        }

        .bu-step:last-child {
            border-right: 0;
        }

        .bu-step small {
            color: #888;
            font-size: 11px;
            letter-spacing: 2px;
        }

        .bu-step strong {
            display: block;
            color: white;
            font-size: 25px;
            font-weight: 900;
            font-style: italic;
            margin: 25px 0 15px;
        }

        .bu-step p {
            color: #aaa;
            font-size: 13px;
            line-height: 1.8;
        }


        /* ATHLETE STORY COLLECTION */

        .bu-collection {
            background: #eeede8;
            color: #111;
            padding: 75px 6%;
        }

        .bu-section .bu-collection h3 {
            color: #111;
            font-size: clamp(40px, 7vw, 100px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.05em;
            line-height: .95;
            margin: 0 0 30px;
        }

        .bu-collection h3 span {
            color: #777;
            display: block;
        }

        .bu-collection p {
            color: #555;
            font-size: 14px;
            line-height: 1.8;
            max-width: 650px;
        }

        .bu-coming-soon {
            display: inline-block;
            border: 1px solid #aaa;
            padding: 15px 20px;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 2px;
            margin-top: 25px;
        }


        /* NOMINATION POPUP */

        .bu-dialog {
            width: min(600px, 92vw);
            max-height: 90vh;
            overflow-y: auto;
            padding: 0;
            border: 1px solid #555;
            background: #181818;
            color: white;
        }

        .bu-dialog::backdrop {
            background: rgba(0,0,0,.85);
            backdrop-filter: blur(5px);
        }

        .bu-dialog-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #111;
            border-bottom: 1px solid #444;
            padding: 20px 30px;
            font-size: 11px;
            letter-spacing: 2px;
        }

        .bu-close {
            background: transparent;
            color: white;
            border: 1px solid #555;
            font-size: 23px;
            width: 35px;
            height: 35px;
            cursor: pointer;
        }

        .bu-dialog-body {
            padding: 35px;
        }

        .bu-dialog-body h2 {
            color: white;
            font-size: clamp(30px, 5vw, 45px);
            font-weight: 900;
            font-style: italic;
            line-height: 1;
            margin: 0 0 25px;
        }

        .bu-dialog-body p {
            color: #bbb;
            font-size: 14px;
            line-height: 1.8;
        }

        .bu-dialog-item {
            padding: 18px 0;
            border-bottom: 1px solid #444;
            color: #ddd;
            font-size: 13px;
            line-height: 1.7;
        }

        .bu-dialog-notice {
            border: 1px solid #555;
            padding: 20px;
            margin: 25px 0;
            color: #aaa;
            font-size: 12px;
            line-height: 1.8;
        }

        .bu-dialog-notice strong {
            display: block;
            color: white;
            margin-bottom: 10px;
        }

        .bu-section button:focus-visible,
        .bu-section a:focus-visible,
        .bu-dialog button:focus-visible,
        .bu-dialog a:focus-visible {
            outline: 2px solid #aaa;
            outline-offset: 4px;
        }


        /* MOBILE RESPONSIVENESS */

        @media (max-width: 750px) {

            .bu-hero {
                min-height: 550px;
            }

            .bu-overlay {
                background: rgba(0,0,0,.65);
            }

            .bu-topline {
                font-size: 8px;
                letter-spacing: 1px;
                margin-bottom: 45px;
            }

            .bu-participation-grid,
            .bu-process-grid {
                grid-template-columns: 1fr;
            }

            .bu-card {
                padding: 25px;
            }

            .bu-step {
                border-right: 0;
                border-bottom: 1px solid #444;
            }

            .bu-step:last-child {
                border-bottom: 0;
            }

            .bu-participation,
            .bu-collection {
                padding: 50px 5%;
            }

            .bu-dialog-body {
                padding: 25px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .bu-button {
                transition: none;
            }

        }

        /* =====================================
           REFERENCE COBALT & OFF-WHITE THEME
        ===================================== */

        .bu-section {
            background: var(--bg-canvas, #F4F5F7) !important;
            color: var(--ink, #0B0D12) !important;
            padding: 32px 4% 88px !important;
            max-width: 1440px;
            margin: 0 auto;
        }

        .bu-hero {
            border-radius: var(--radius-xl, 30px);
            min-height: 540px;
            background: var(--cobalt-gradient, linear-gradient(135deg, #0D52FF 0%, #001B6B 100%));
            box-shadow: var(--shadow-lg);
        }

        .bu-hero img {
            filter: saturate(0.85) contrast(1.08);
            opacity: 0.55;
        }

        .bu-overlay {
            background: linear-gradient(
                105deg,
                rgba(0, 20, 82, 0.94) 0%,
                rgba(0, 38, 150, 0.72) 55%,
                rgba(0, 14, 52, 0.45) 100%
            );
        }

        .bu-topline {
            font-family: var(--font-mono, monospace);
            color: rgba(255, 255, 255, 0.72);
            letter-spacing: 0.14em;
        }

        .bu-title span {
            color: rgba(255, 255, 255, 0.62);
        }

        .bu-description {
            color: rgba(255, 255, 255, 0.85);
            font-size: 16px;
        }

        .bu-image-note {
            color: rgba(255, 255, 255, 0.55);
        }

        .bu-manifesto,
        .bu-collection,
        .bu-process,
        .bu-participation {
            background: #FFFFFF;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-lg, 24px);
            margin-top: 24px;
            padding: 48px 5%;
            color: var(--ink, #0B0D12);
            box-shadow: var(--shadow-sm);
        }

        .bu-label {
            font-family: var(--font-mono, monospace);
            color: var(--cobalt, #0044FF) !important;
            letter-spacing: 0.14em;
            font-weight: 700;
        }

        .bu-heading {
            color: var(--ink, #0B0D12) !important;
        }

        .bu-card,
        .bu-step {
            background: var(--bg-canvas, #F4F5F7) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: var(--radius-md, 18px) !important;
            color: var(--ink, #0B0D12) !important;
            transition: transform 0.3s var(--ease-out), border-color 0.25s ease, box-shadow 0.3s ease;
        }

        .bu-card:hover,
        .bu-step:hover {
            transform: translateY(-4px);
            border-color: var(--cobalt, #0044FF) !important;
            box-shadow: var(--shadow-md);
        }

        .bu-card-number {
            color: var(--cobalt, #0044FF) !important;
            font-family: var(--font-mono, monospace);
        }

        .bu-card-note,
        .bu-coming-soon {
            color: var(--ink-muted, #7A818E) !important;
        }

        .bu-button {
            background: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
            border-radius: 999px !important;
            border: 1px solid var(--bg-obsidian, #0B0D12) !important;
            padding: 14px 26px !important;
            transition: transform 0.25s var(--ease-out), background 0.25s ease;
        }

        .bu-button:hover {
            background: var(--cobalt, #0044FF) !important;
            border-color: var(--cobalt, #0044FF) !important;
            transform: translateY(-2px);
        }

        .bu-button-outline {
            background: transparent !important;
            color: var(--ink, #0B0D12) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
        }

        .bu-button-outline:hover {
            background: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
            border-color: var(--bg-obsidian, #0B0D12) !important;
        }

        .bu-dialog {
            border-radius: var(--radius-xl, 28px) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            background: #FFFFFF !important;
            color: var(--ink, #0B0D12) !important;
            overflow: hidden;
        }

        .bu-dialog-header {
            background: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
        }

        .bu-close {
            border-radius: 50% !important;
        }

        .bu-dialog-item {
            background: var(--bg-canvas, #F4F5F7) !important;
            border-color: var(--border-subtle, #E2E5EB) !important;
            border-radius: 14px !important;
            color: var(--ink, #0B0D12) !important;
        }

        .bu-dialog-notice {
            background: var(--cobalt-tint, rgba(0, 68, 255, 0.08)) !important;
            color: var(--cobalt, #0044FF) !important;
            border-radius: 12px !important;
            border: 0 !important;
        }

        /* INTERACTIVE PROCESS STEPPER + GLOWING TIMELINE TRACK */

        .bu-timeline-track {
            position: relative;
            height: 3px;
            background: var(--border-subtle, #E2E5EB);
            border-radius: 999px;
            margin: 22px 0 24px;
            overflow: visible;
        }

        .bu-timeline-fill {
            height: 100%;
            width: 33.333%;
            background: linear-gradient(90deg, #1A5CFF, #0044FF);
            border-radius: 999px;
            box-shadow: 0 0 14px rgba(0, 68, 255, 0.55);
            transition: width 0.45s var(--ease-out);
        }

        .bu-step {
            position: relative;
            cursor: pointer;
            text-align: left;
            transition: transform 0.3s var(--ease-out), background 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .bu-step::before {
            content: "";
            position: absolute;
            top: -31px;
            left: 24px;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: #FFFFFF;
            border: 2px solid var(--border-subtle, #E2E5EB);
            transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        }

        .bu-step.active::before {
            background: var(--cobalt, #0044FF);
            border-color: #FFFFFF;
            box-shadow: 0 0 0 4px rgba(0, 68, 255, 0.24), 0 0 16px rgba(0, 68, 255, 0.65);
            transform: scale(1.2);
        }

        .bu-step.active {
            background: var(--cobalt-gradient, linear-gradient(145deg, #0D52FF, #002380)) !important;
            border-color: transparent !important;
            color: #FFFFFF !important;
            box-shadow: var(--shadow-cobalt);
            transform: translateY(-4px);
        }

        .bu-step.active * {
            color: #FFFFFF !important;
        }

        .bu-step-detail {
            margin-top: 18px;
            padding: 20px 24px;
            border-radius: var(--radius-md, 18px);
            background: var(--bg-canvas, #F4F5F7);
            border: 1px solid var(--border-subtle, #E2E5EB);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
            animation: buFadeUp 0.35s var(--ease-out) both;
        }

        .bu-step-detail strong {
            font-size: 14px;
            color: var(--ink, #0B0D12);
        }

        .bu-step-detail span {
            font-size: 13px;
            color: var(--ink-secondary, #4B5260);
        }

        @keyframes buFadeUp {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* SIDE-SCROLLING UNSEEN STORY RAIL */

        .bu-collection-head {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
            margin-bottom: 24px;
        }

        .bu-rail-controls {
            display: flex;
            gap: 10px;
        }

        .bu-rail-btn {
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

        .bu-rail-btn:hover {
            background: var(--cobalt, #0044FF);
            border-color: var(--cobalt, #0044FF);
            color: #FFFFFF;
            transform: scale(1.06);
        }

        .bu-story-rail {
            display: flex;
            gap: 16px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            scrollbar-width: none;
            padding: 6px 2px 14px;
        }

        .bu-story-rail::-webkit-scrollbar {
            display: none;
        }

        .bu-story-card {
            flex: 0 0 300px;
            scroll-snap-align: start;
            background: var(--bg-canvas, #F4F5F7);
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-lg, 24px);
            padding: 26px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 230px;
            transition: transform 0.35s var(--ease-out), border-color 0.25s ease, box-shadow 0.35s ease;
        }

        .bu-story-card:hover {
            transform: translateY(-5px);
            border-color: var(--cobalt, #0044FF);
            box-shadow: var(--shadow-md);
        }

        .bu-story-card.featured {
            background: var(--cobalt-gradient, linear-gradient(145deg, #0D52FF, #002380));
            border-color: transparent;
            color: #FFFFFF;
            box-shadow: var(--shadow-cobalt);
        }

        .bu-story-card.featured * {
            color: #FFFFFF !important;
        }

        .bu-story-tag {
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.14em;
            color: var(--cobalt, #0044FF);
        }

        .bu-story-card h4 {
            font-size: 20px;
            font-weight: 600 !important;
            margin: 14px 0 8px;
            color: var(--ink, #0B0D12);
        }

        .bu-story-card p {
            font-size: 13px;
            line-height: 1.6;
            color: var(--ink-secondary, #4B5260);
            margin: 0;
        }

        /* ---------------------------------
           HERO PHOTO — RIGHT SIDE, FADE-IN
        --------------------------------- */

        .bu-hero .bu-hero-photo {
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            width: 48%;
            overflow: hidden;
            opacity: 0;
            transform: translateX(36px);
            transition:
                opacity 1.2s ease 0.25s,
                transform 1.2s var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1)) 0.25s;
            -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 34%);
            mask-image: linear-gradient(to right, transparent 0%, #000 34%);
        }

        .bu-hero .bu-hero-photo.is-visible {
            opacity: 1;
            transform: translateX(0);
        }

        .bu-hero .bu-hero-photo img {
            opacity: 1;
            object-fit: cover;
            object-position: center 22%;
            filter: saturate(0.9) contrast(1.05);
        }

        /* keep the left side dark for text, leave the photo clear */
        .bu-hero .bu-overlay {
            background: linear-gradient(
                105deg,
                rgba(0, 20, 82, 0.94) 0%,
                rgba(0, 38, 150, 0.55) 45%,
                rgba(0, 14, 52, 0) 78%
            );
        }

        @media (max-width: 1000px) {
            .bu-hero .bu-hero-photo {
                width: 42%;
            }
        }

        @media (max-width: 750px) {
            .bu-hero .bu-hero-photo {
                width: 100%;
                -webkit-mask-image: none;
                mask-image: none;
            }

            .bu-hero .bu-hero-photo.is-visible {
                opacity: 0.4;
            }

            .bu-hero .bu-overlay {
                background: rgba(0, 20, 82, 0.6);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .bu-hero .bu-hero-photo {
                transition: none;
                transform: none;
            }
        }

        /* ---------------------------------
           READABILITY — dark text on light cards
        --------------------------------- */

        .bu-section .bu-card h3 {
            color: var(--ink, #0B0D12) !important;
        }

        .bu-section .bu-card p {
            color: var(--ink-secondary, #4B5260) !important;
        }

        .bu-card-note {
            color: var(--ink-muted, #7A818E) !important;
        }

        .bu-step:not(.active) small {
            color: var(--ink-muted, #7A818E) !important;
        }

        .bu-step:not(.active) strong {
            color: var(--ink, #0B0D12) !important;
        }

        .bu-step:not(.active) p {
            color: var(--ink-secondary, #4B5260) !important;
        }

        .bu-dialog-body h2 {
            color: var(--ink, #0B0D12) !important;
        }

        .bu-dialog-body p {
            color: var(--ink-secondary, #4B5260) !important;
        }

        .bu-dialog-notice strong {
            color: var(--ink, #0B0D12) !important;
        }

        /* remove the lines above and below the steps */
        .bu-process-grid {
            border-top: 0 !important;
            border-bottom: 0 !important;
        }

        /* "UNSEEN." — dark grey, same font as the rest of the heading */
        .bu-section .bu-heading .bu-unseen-word {
            color: #4B5260 !important;
        }

        /* ---------------------------------
           STORY CARDS — BLUE FOLLOWS THE CURSOR
        --------------------------------- */

        .bu-story-card {
            position: relative;
            isolation: isolate;
            cursor: pointer;
        }

        .bu-story-card::before {
            content: "";
            position: absolute;
            inset: -1px;
            border-radius: inherit;
            background: var(--cobalt-gradient, linear-gradient(145deg, #0D52FF, #002380));
            opacity: 0;
            z-index: -1;
            transition: opacity 0.4s ease;
        }

        .bu-story-card,
        .bu-story-card * {
            transition-property: color, opacity, transform, border-color, box-shadow;
            transition-duration: 0.35s;
        }

        .bu-story-card.featured {
            background: var(--bg-canvas, #F4F5F7);
        }

        .bu-story-card.featured::before {
            opacity: 1;
        }

        .bu-story-card:focus-visible {
            outline: 2px solid var(--cobalt, #0044FF);
            outline-offset: 3px;
        }

    `;

    document.head.appendChild(style);


    // =====================================
    // VALIDATE NOMINATION FORM
    // =====================================

    function getNominationLink() {

        try {

            const url = new URL(
                config.nominationForm
            );

            if (

                url.protocol === "https:" &&

                (
                    url.hostname === "forms.gle" ||

                    (
                        url.hostname === "docs.google.com" &&

                        url.pathname.startsWith("/forms/")
                    )
                )

            ) {

                return url.href;

            }

        } catch (error) {

            return "";

        }

        return "";

    }


    // =====================================
    // INITIALISE SECTION
    // =====================================

    function initialiseUnseen() {

        const section = document.querySelector(

            "section#unseen, " +
            "section.unseen, " +
            "section#unseen-athlete"

        );

        if (!section) {

            console.warn(
                "BACK'EM Unseen Athlete section not found."
            );

            return;

        }

        section.className = "bu-section";

        if (!section.id) {
            section.id = "unseen";
        }

        section.innerHTML = `

            <!-- CINEMATIC HERO -->

            <div class="bu-hero">

                <div class="bu-hero-photo">
                    <img
                        src="${config.image}"
                        alt="Illustrative visual of an athlete training"
                        loading="lazy">
                </div>

                <div class="bu-overlay"></div>

                <div class="bu-hero-content">

                    <div class="bu-topline">

                        <span>
                            BACK’EM / THE UNSEEN PROJECT
                        </span>

                        <span>INDIA</span>

                    </div>

                    <h2 class="bu-title">

                        THE UNSEEN

                        <span>ATHLETE.</span>

                    </h2>

                    <h3 class="bu-subtitle">

                        THE WORLD DOESN'T SEE
                        EVERY ATHLETE. WE DO.

                    </h3>

                    <p class="bu-description">

                        Behind every athlete is a story.

                        Behind every achievement is
                        a journey that often goes unseen.

                        We believe those journeys
                        deserve to be recognised.

                    </p>

                    <small class="bu-image-note">

                        BACK’EM / ILLUSTRATIVE VISUAL

                    </small>

                </div>

            </div>


            <!-- PARTICIPATION -->

            <div class="bu-participation">

                <span class="bu-label">

                    EVERY ATHLETE HAS A STORY

                </span>

                <h3 class="bu-heading">

                    LET THE WORLD<br>
                    SEE THE <span class="bu-unseen-word">UNSEEN.</span>

                </h3>

                <p class="bu-description">

                    Whether it's someone you admire
                    or a journey of your own,
                    there is a place for it at BACK’EM.

                </p>

                <div class="bu-participation-grid">


                    <!-- PUBLIC NOMINATION -->

                    <div class="bu-card">

                        <span class="bu-card-number">

                            01

                        </span>

                        <span class="bu-label">

                            OPEN TO EVERYONE

                        </span>

                        <h3>

                            KNOW AN<br>
                            UNSEEN ATHLETE?

                        </h3>

                        <p>

                            A teammate. A friend.
                            A coach. Someone who shows
                            up every day without recognition.

                            Help us discover their journey.

                        </p>

                        <button
                            type="button"
                            class="bu-button"
                            id="bu-nominate">

                            NOMINATE AN ATHLETE

                            <span>↗</span>

                        </button>

                        <small class="bu-card-note">

                            BACK’EM membership is not
                            required to nominate an athlete.

                        </small>

                    </div>


                    <!-- MEMBER STORY SUBMISSION -->

                    <div class="bu-card">

                        <span class="bu-card-number">

                            02

                        </span>

                        <span class="bu-label">

                            THE BACK’EM ATHLETE

                        </span>

                        <h3>

                            YOUR JOURNEY.<br>
                            YOUR STORY.

                        </h3>

                        <p>

                            Every athlete has a journey
                            that deserves to be heard.

                            Become part of BACK’EM and
                            discover future opportunities
                            to share yours.

                        </p>

                        <a
                            href="${config.joinLink}"
                            class="bu-button bu-button-outline">

                            BECOME A BACK’EM ATHLETE

                            <span>↗</span>

                        </a>

                        <small class="bu-card-note">

                            Personal story submissions
                            for members are planned
                            for a future phase.

                        </small>

                    </div>

                </div>

            </div>


            <!-- HOW IT WORKS -->

            <div class="bu-process">

                <span class="bu-label">

                    FROM UNSEEN TO RECOGNISED

                </span>

                <div class="bu-timeline-track" aria-hidden="true">
                    <div class="bu-timeline-fill" id="bu-timeline-fill"></div>
                </div>

                <div class="bu-process-grid">

                    <button type="button" class="bu-step active" data-step="0" aria-pressed="true">

                        <small>STEP 01</small>

                        <strong>DISCOVER.</strong>

                        <p>

                            Nominate an athlete whose
                            journey deserves recognition.

                        </p>

                    </button>

                    <button type="button" class="bu-step" data-step="1" aria-pressed="false">

                        <small>STEP 02</small>

                        <strong>LISTEN.</strong>

                        <p>

                            BACK’EM reviews nominations
                            and may connect with selected
                            athletes to understand their stories.

                        </p>

                    </button>

                    <button type="button" class="bu-step" data-step="2" aria-pressed="false">

                        <small>STEP 03</small>

                        <strong>RECOGNISE.</strong>

                        <p>

                            Selected stories may be
                            published with the athlete's
                            permission and approval.

                        </p>

                    </button>

                </div>

                <div class="bu-step-detail" id="bu-step-detail">
                    <strong>01 / DISCOVER — Open Community Nominations</strong>
                    <span>Anyone can nominate a teammate, coach, or friend—no follower count or medal required.</span>
                </div>

            </div>


            <!-- PUBLIC STORY COLLECTION -->

            <div class="bu-collection">

                <div class="bu-collection-head">
                    <div>
                        <span class="bu-label">
                            THE UNSEEN COLLECTION
                        </span>

                        <h3>
                            REAL ATHLETES.<br>
                            REAL JOURNEYS.
                            <span>UNTOLD STORIES.</span>
                        </h3>

                        <p>
                            Across India, countless athletes
                            are writing extraordinary stories
                            away from the spotlight.
                        </p>
                    </div>

                    <div class="bu-rail-controls">
                        <button type="button" class="bu-rail-btn" id="bu-rail-prev" aria-label="Previous spotlight">‹</button>
                        <button type="button" class="bu-rail-btn" id="bu-rail-next" aria-label="Next spotlight">›</button>
                    </div>
                </div>

                <div class="bu-story-rail" id="bu-story-rail">
                    <article class="bu-story-card featured">
                        <span class="bu-story-tag">SPOTLIGHT 01 / TRACK &amp; ROAD</span>
                        <h4>5:00 AM Before the City Wakes</h4>
                        <p>Every morning session logged before work or college—discipline without an audience.</p>
                    </article>
                    <article class="bu-story-card">
                        <span class="bu-story-tag">SPOTLIGHT 02 / COMEBACK</span>
                        <h4>Rebuilding After Injury</h4>
                        <p>Months of quiet rehab, patience, and returning to the starting line stronger than before.</p>
                    </article>
                    <article class="bu-story-card">
                        <span class="bu-story-tag">SPOTLIGHT 03 / GRASSROOTS</span>
                        <h4>Training With What You Have</h4>
                        <p>Athletes turning local grounds and community support into national-level ambition.</p>
                    </article>
                    <article class="bu-story-card">
                        <span class="bu-story-tag">SPOTLIGHT 04 / COACHING</span>
                        <h4>The Mentors Behind the Scenes</h4>
                        <p>Coaches and teammates who show up first, stay last, and keep everyone moving forward.</p>
                    </article>
                </div>

                <span class="bu-coming-soon">

                    FIRST STORIES COMING SOON

                </span>

            </div>


            <!-- NOMINATION POPUP -->

            <dialog
                class="bu-dialog"
                id="bu-dialog"
                aria-labelledby="bu-dialog-title">

                <div class="bu-dialog-header">

                    <span>

                        BACK’EM / THE UNSEEN PROJECT

                    </span>

                    <button
                        type="button"
                        class="bu-close"
                        id="bu-close"
                        aria-label="Close nomination popup">

                        ×

                    </button>

                </div>

                <div class="bu-dialog-body">

                    <span class="bu-label">

                        OPEN TO EVERYONE

                    </span>

                    <h2 id="bu-dialog-title">

                        GIVE AN ATHLETE
                        THEIR MOMENT.

                    </h2>

                    <p>

                        Tell us about someone whose
                        dedication to sport deserves
                        to be recognised.

                    </p>

                    <div class="bu-dialog-item">

                        01 — Who is the athlete
                        and what sport do they play?

                    </div>

                    <div class="bu-dialog-item">

                        02 — What makes their
                        sporting journey special?

                    </div>

                    <div class="bu-dialog-item">

                        03 — Why do you believe
                        their story should be heard?

                    </div>

                    <p>

                        Please obtain their permission
                        before sharing personal information.

                        Nominations do not guarantee
                        publication.

                    </p>

                    <div
                        class="bu-dialog-notice"
                        id="bu-nomination-status">

                    </div>

                    <div id="bu-form-action"></div>

                </div>

            </dialog>

        `;


        // =====================================
        // NOMINATION POPUP FUNCTIONALITY
        // =====================================

        const dialog = section.querySelector(
            "#bu-dialog"
        );

        const nominateButton = section.querySelector(
            "#bu-nominate"
        );

        const closeButton = section.querySelector(
            "#bu-close"
        );

        const formLink = getNominationLink();

        const status = section.querySelector(
            "#bu-nomination-status"
        );


        if (formLink) {

            status.innerHTML = `

                <strong>

                    NOMINATIONS ARE OPEN.

                </strong>

                Complete the nomination form
                to tell us about the athlete.

            `;

            const link = document.createElement("a");

            link.href = formLink;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.className = "bu-button";

            link.textContent =
                "CONTINUE TO NOMINATION FORM ↗";

            section.querySelector(
                "#bu-form-action"
            ).appendChild(link);

        } else {

            status.innerHTML = `

                <strong>

                    NOMINATIONS OPENING SOON.

                </strong>

                We are preparing the nomination
                experience.

                No information is being
                collected through this preview.

            `;

        }


        nominateButton.addEventListener(
            "click",
            () => {

                dialog.showModal();

            }
        );


        closeButton.addEventListener(
            "click",
            () => {

                dialog.close();

            }
        );


        dialog.addEventListener(
            "click",
            event => {

                if (event.target === dialog) {

                    const bounds =
                        dialog.getBoundingClientRect();

                    const outside =

                        event.clientX < bounds.left ||

                        event.clientX > bounds.right ||

                        event.clientY < bounds.top ||

                        event.clientY > bounds.bottom;

                    if (outside) {
                        dialog.close();
                    }

                }

            }
        );


        dialog.addEventListener(
            "close",
            () => {

                nominateButton.focus({
                    preventScroll: true
                });

            }
        );


        // =====================================
        // IMAGE FALLBACK
        // =====================================

        const image = section.querySelector(
            ".bu-hero img"
        );

        function hideMissingImage() {

            image.style.display = "none";

            section.querySelector(
                ".bu-image-note"
            ).style.display = "none";

        }

        image.addEventListener(
            "error",
            hideMissingImage
        );

        if (image.complete && !image.naturalWidth) {

            hideMissingImage();

        }

        // =====================================
        // HERO PHOTO FADE-IN (with the hero text)
        // =====================================

        const heroEl = section.querySelector(".bu-hero");
        const heroPhoto = section.querySelector(".bu-hero-photo");

        if (heroEl && heroPhoto) {

            if ("IntersectionObserver" in window) {

                new IntersectionObserver(entries => {

                    entries.forEach(entry => {
                        heroPhoto.classList.toggle("is-visible", entry.isIntersecting);
                    });

                }, { threshold: 0.3 }).observe(heroEl);

            } else {

                heroPhoto.classList.add("is-visible");

            }

        }

        // =====================================
        // INTERACTIVE PROCESS STEPPER & RAIL
        // =====================================

        const stepDetails = [
            {
                title: "01 / DISCOVER — Open Community Nominations",
                desc: "Anyone can nominate a teammate, coach, or friend—no follower count or medal required."
            },
            {
                title: "02 / LISTEN — Athlete-First Conversations",
                desc: "Our team reviews every nomination and reaches out directly to hear the real story behind the sport."
            },
            {
                title: "03 / RECOGNISE — Published With Consent",
                desc: "Stories are shaped collaboratively and shared only with the athlete's full review and approval."
            }
        ];

        const steps = section.querySelectorAll(".bu-step");
        const stepDetailEl = section.querySelector("#bu-step-detail");
        const timelineFill = section.querySelector("#bu-timeline-fill");

        // Moving the cursor onto a step (or focusing / tapping it) selects it:
        // the blue card, the glowing dot and the progress bar all follow.
        const selectStep = (stepEl, idx) => {
            if (stepEl.classList.contains("active")) return;
            steps.forEach(s => {
                s.classList.remove("active");
                s.setAttribute("aria-pressed", "false");
            });
            stepEl.classList.add("active");
            stepEl.setAttribute("aria-pressed", "true");
            if (timelineFill) {
                timelineFill.style.width = ((idx + 1) * 33.333) + "%";
            }
            if (stepDetailEl && stepDetails[idx]) {
                stepDetailEl.style.animation = "none";
                stepDetailEl.offsetHeight;
                stepDetailEl.style.animation = "";
                stepDetailEl.innerHTML = `
                        <strong>${stepDetails[idx].title}</strong>
                        <span>${stepDetails[idx].desc}</span>
                    `;
            }
        };

        steps.forEach((stepEl, idx) => {
            stepEl.addEventListener("pointerenter", () => selectStep(stepEl, idx));
            stepEl.addEventListener("focus", () => selectStep(stepEl, idx));
            stepEl.addEventListener("click", () => selectStep(stepEl, idx));
        });

        const storyRail = section.querySelector("#bu-story-rail");
        const railPrev = section.querySelector("#bu-rail-prev");
        const railNext = section.querySelector("#bu-rail-next");

        if (storyRail && railPrev && railNext) {
            railPrev.addEventListener("click", () => {
                storyRail.scrollBy({ left: -320, behavior: "smooth" });
            });
            railNext.addEventListener("click", () => {
                storyRail.scrollBy({ left: 320, behavior: "smooth" });
            });
        }

        // The blue highlight follows the cursor (or keyboard focus / tap)
        if (storyRail) {

            const storyCards = storyRail.querySelectorAll(".bu-story-card");

            const setFeatured = card => {
                storyCards.forEach(c => c.classList.toggle("featured", c === card));
            };

            storyCards.forEach(card => {
                card.tabIndex = 0;
                card.addEventListener("pointerenter", () => setFeatured(card));
                card.addEventListener("focus", () => setFeatured(card));
                card.addEventListener("click", () => setFeatured(card));
            });

        }

    }


    // =====================================
    // START
    // =====================================

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseUnseen
        );

    } else {

        initialiseUnseen();

    }

})();