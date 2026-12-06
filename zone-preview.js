(() => {

    const style = document.createElement("style");

    style.textContent = `

        /* BACK’EM — COBALT ATHLETE ZONE PREVIEW */

        .zpc-outer {
            max-width: 1440px;
            margin: 0 auto;
            padding: 20px 4% 64px;
        }

        #zone.zpc-section {
            max-width: 1344px;
            margin: 24px auto 64px;
            background:
                radial-gradient(circle at 82% 45%, rgba(26, 92, 255, 0.55) 0%, transparent 50%),
                linear-gradient(135deg, #0038DB 0%, #001B6B 55%, #080B14 100%) !important;
            color: #FFFFFF !important;
            padding: 48px 5%;
            border-radius: var(--radius-xl, 30px);
            position: relative;
            overflow: hidden;
            box-shadow: var(--shadow-lg, 0 24px 56px rgba(0, 26, 98, 0.18));
        }

        #zone .zpc-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.14em;
            color: rgba(255, 255, 255, 0.7) !important;
        }

        .zpc-layout {
            display: grid;
            grid-template-columns: 1fr auto;
            align-items: center;
            gap: 40px;
            padding: 42px 0;
        }

        #zone .zpc-title {
            font-family: var(--font-heading) !important;
            font-size: clamp(36px, 5vw, 68px) !important;
            font-weight: 600 !important;
            font-style: normal !important;
            letter-spacing: -0.04em !important;
            line-height: 1.04 !important;
            margin: 0 0 18px;
            color: #FFFFFF !important;
        }

        #zone .zpc-title span {
            color: rgba(255, 255, 255, 0.58) !important;
        }

        #zone .zpc-description {
            color: rgba(255, 255, 255, 0.82) !important;
            font-size: 16px;
            line-height: 1.65;
            max-width: 480px;
            margin: 0 0 28px;
        }

        #zone .zpc-button {
            display: inline-flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
            padding: 15px 26px;
            background: #FFFFFF !important;
            color: var(--ink, #0B0D12) !important;
            border-radius: 999px;
            text-decoration: none;
            font-size: 13px;
            font-weight: 700;
            transition: transform 0.25s var(--ease-out), background 0.25s ease, color 0.25s ease;
        }

        #zone .zpc-button:hover {
            background: #E8EEFF !important;
            color: var(--cobalt, #0044FF) !important;
            transform: translateY(-2px);
        }

        #zone .zpc-button:focus-visible {
            outline: 2px solid #FFFFFF;
            outline-offset: 4px;
        }

        /* CONCENTRIC COBALT RINGS */

        #zone .zpc-symbol {
            position: relative;
            width: clamp(140px, 18vw, 240px);
            aspect-ratio: 1;
            display: grid;
            place-items: center;
            border: 1px solid rgba(255, 255, 255, 0.22);
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.04);
        }

        #zone .zpc-ring {
            width: 72%;
            aspect-ratio: 1;
            display: grid;
            place-items: center;
            border: 1px dashed rgba(255, 255, 255, 0.35);
            border-radius: 50%;
            animation: zpcSpin 24s linear infinite;
        }

        #zone .zpc-inner-ring {
            width: 60%;
            aspect-ratio: 1;
            display: grid;
            place-items: center;
            border: 1px solid rgba(255, 255, 255, 0.58);
            border-radius: 50%;
        }

        #zone .zpc-dot {
            width: 24%;
            aspect-ratio: 1;
            background: #FFFFFF;
            border-radius: 50%;
            box-shadow: 0 0 28px rgba(255, 255, 255, 0.85);
            animation: zpcPulse 2.8s ease-in-out infinite;
        }

        .zpc-orbit-node {
            position: absolute;
            background: rgba(255, 255, 255, 0.14);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.28);
            color: #FFFFFF;
            font-family: var(--font-mono, monospace);
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 0.1em;
            padding: 5px 10px;
            border-radius: 999px;
            white-space: nowrap;
            transition: transform 0.25s ease, background 0.25s ease;
        }

        .zpc-orbit-node:hover {
            background: #FFFFFF;
            color: var(--cobalt, #0044FF);
            transform: scale(1.08);
        }

        .zpc-node-1 { top: -8px; left: 50%; transform: translateX(-50%); }
        .zpc-node-2 { right: -18px; top: 50%; transform: translateY(-50%); }
        .zpc-node-3 { bottom: -8px; left: 50%; transform: translateX(-50%); }
        .zpc-node-4 { left: -18px; top: 50%; transform: translateY(-50%); }

        @keyframes zpcSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        @keyframes zpcPulse {
            0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(255, 255, 255, 0.7); }
            50% { transform: scale(1.22); box-shadow: 0 0 38px rgba(143, 179, 255, 1); }
        }

        #zone .zpc-bottom {
            border-top: 1px solid rgba(255, 255, 255, 0.16);
            padding-top: 20px;
            font-family: var(--font-mono, monospace);
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.16em;
            color: rgba(255, 255, 255, 0.68) !important;
        }

        @media (max-width: 760px) {
            #zone.zpc-section {
                margin: 16px 4% 48px;
                padding: 32px 6%;
                border-radius: 22px;
            }

            .zpc-layout {
                gap: 20px;
                padding: 28px 0;
            }

            #zone .zpc-symbol {
                width: 90px;
            }
        }

        @media (max-width: 460px) {
            .zpc-layout {
                grid-template-columns: 1fr;
            }

            #zone .zpc-symbol {
                display: none;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            #zone .zpc-button {
                transition: none;
            }
        }

    `;

    document.head.appendChild(style);

    function initialiseZonePreview() {

        const section = document.getElementById("zone");

        if (!section) return;

        section.className = "zpc-section";

        section.innerHTML = `

            <div class="zpc-top">

                <span>03 / THE ATHLETE EXPERIENCE</span>

                <span>BACK’EM / ATHLETE CLUB</span>

            </div>

            <div class="zpc-layout">

                <div>

                    <h2 class="zpc-title">

                        Your Sport.<br>
                        <span>Your Space.</span>

                    </h2>

                    <p class="zpc-description">

                        A personal space to track goals,
                        reflect on sessions, and grow at your own pace.

                    </p>

                    <a class="zpc-button"
                       href="athlete-zone.html">

                        Enter Athlete Zone

                        <span aria-hidden="true">↗</span>

                    </a>

                </div>

                <div class="zpc-symbol" aria-hidden="true">

                    <span class="zpc-orbit-node zpc-node-1">TRACK</span>
                    <span class="zpc-orbit-node zpc-node-2">GOALS</span>
                    <span class="zpc-orbit-node zpc-node-3">REFLECT</span>
                    <span class="zpc-orbit-node zpc-node-4">PACE</span>

                    <div class="zpc-ring">

                        <div class="zpc-inner-ring">

                            <div class="zpc-dot"></div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="zpc-bottom">

                YOUR JOURNEY · YOUR RULES · YOUR PACE

            </div>

        `;

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseZonePreview
        );

    } else {

        initialiseZonePreview();

    }

})();
