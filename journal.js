
(() => {

    const articles = [
        {
            category: "Athlete Culture",
            title: "THE WORK NOBODY SEES.",
            description: "Behind every sporting moment is a journey that rarely makes the headlines.",
            image: "journal-1.jpg",
            time: "2 MIN READ",
            content: [
                "Sport is often remembered through its biggest moments. The winning point, the finish line, the medal and the celebration.",
                "But an athlete's journey is built through countless ordinary days. Early mornings, repeated attempts, quiet improvements and decisions to keep showing up.",
                "Progress does not always arrive with recognition. Sometimes it is simply learning something new, recovering well or finding the courage to try again.",
                "At BACK’EM, we believe these moments deserve recognition too. Because the journey matters as much as the result."
            ]
        },
        {
            category: "Indian Sport",
            title: "BEYOND THE BIG STAGE.",
            description: "Celebrating sporting journeys beyond the spotlight.",
            image: "journal-2.jpg",
            time: "2 MIN READ",
            content: [
                "Sport exists far beyond professional stadiums and televised competitions.",
                "Across India, athletes pursue their ambitions on school grounds, local courts, running tracks and community playgrounds.",
                "Their journeys are different, shaped by their circumstances, opportunities and support systems.",
                "Building a stronger sporting culture begins with recognising athletes at every level."
            ]
        },
        {
            category: "Gear & Innovation",
            title: "EVERY DETAIL MATTERS.",
            description: "Understanding the relationship between athletes and their equipment.",
            image: "journal-3.jpg",
            time: "2 MIN READ",
            content: [
                "Good sporting equipment begins with understanding the athlete.",
                "Comfort, movement, fit and durability can influence how an athlete experiences training and competition.",
                "Different sports, environments and individuals bring different requirements.",
                "Meaningful innovation starts by listening to those who actually use the equipment."
            ]
        },
        {
            category: "Training & Recovery",
            title: "REST IS PART OF THE WORK.",
            description: "Understanding the importance of recovery in an athlete's journey.",
            image: "journal-4.jpg",
            time: "2 MIN READ",
            content: [
                "Training is only one part of an athlete's journey.",
                "Rest, sleep and appropriate recovery also deserve attention.",
                "Every athlete has different needs. Learning to recognise those needs is an important part of developing sustainable habits.",
                "Recovery should not be viewed as a failure of discipline. Individual training and recovery decisions should be guided by qualified professionals where appropriate."
            ]
        },
        {
            category: "Perspectives",
            title: "WHO GETS TO BE AN ATHLETE?",
            description: "Questioning the traditional definition of an athlete.",
            image: "journal-5.jpg",
            time: "2 MIN READ",
            content: [
                "Does being an athlete require a medal, a professional contract or a particular level of performance?",
                "We believe sporting identity can extend beyond these conventional measures.",
                "The person discovering a new sport, the recreational runner and the competitive athlete all have meaningful sporting journeys.",
                "Different levels. Different ambitions. A shared connection to sport."
            ]
        },
        {
            category: "Athlete Culture",
            title: "MORE THAN A SCOREBOARD.",
            description: "Finding meaning in sport beyond winning and losing.",
            image: "journal-6.jpg",
            time: "2 MIN READ",
            content: [
                "Results matter, but they do not tell the entire story.",
                "Sport can create friendships, teach patience and help people discover new aspects of themselves.",
                "The experiences we carry beyond competition can be just as meaningful as the results we achieve.",
                "An athlete's identity deserves room to grow beyond the scoreboard."
            ]
        }
    ];

    const categories = [
        "All",
        "Athlete Culture",
        "Training & Recovery",
        "Indian Sport",
        "Gear & Innovation",
        "Perspectives"
    ];

    const style = document.createElement("style");

    style.textContent = `

        .bj-section {
            background: #eeede8;
            color: #111;
            padding: 85px 6% !important;
            text-align: left;
        }

        .bj-section *,
        .bj-dialog * {
            box-sizing: border-box;
        }

        .bj-topline {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            color: #777;
            font-size: 10px;
            letter-spacing: 2px;
            margin-bottom: 35px;
        }

        .bj-section .bj-title {
            font-size: clamp(48px, 10vw, 145px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.065em;
            line-height: .9;
            color: #111;
            margin: 0 0 25px;
        }

        .bj-section .bj-subtitle {
            font-size: clamp(22px, 4vw, 42px);
            font-weight: 900;
            font-style: italic;
            color: #777;
            line-height: 1.1;
            margin: 0 0 25px;
        }

        .bj-description {
            max-width: 650px;
            color: #555;
            font-size: 15px;
            line-height: 1.8;
            margin-bottom: 40px;
        }

        /* FEATURED ARTICLE */

        .bj-feature {
            display: grid;
            grid-template-columns: 1.3fr 1fr;
            background: #111;
            color: #fff;
            min-height: 420px;
            margin-bottom: 45px;
        }

        .bj-feature-image,
        .bj-card-image {
            position: relative;
            overflow: hidden;
            background: radial-gradient(
                circle at center,
                #555,
                #151515 75%
            );
        }

        .bj-feature-image {
            min-height: 380px;
        }

        .bj-feature-image img,
        .bj-card-image img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: grayscale(100%);
            transition: transform .5s;
        }

        .bj-image-fallback {
            position: absolute;
            inset: 0;
            display: grid;
            place-items: center;
            color: #888;
            font-size: clamp(35px, 6vw, 85px);
            font-style: italic;
            font-weight: 900;
            letter-spacing: -.06em;
        }

        .bj-feature-content {
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 40px;
        }

        .bj-label {
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 1.5px;
            color: #999;
            line-height: 1.6;
        }

        .bj-feature .bj-feature-title {
            font-size: clamp(30px, 5vw, 65px);
            font-weight: 900;
            font-style: italic;
            line-height: .98;
            letter-spacing: -.04em;
            color: #fff;
            margin: 25px 0;
        }

        .bj-feature-content p {
            color: #bbb;
            font-size: 14px;
            line-height: 1.8;
        }

        .bj-read {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            padding: 17px;
            background: #eeede8;
            color: #111;
            border: 0;
            font-family: inherit;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1px;
            cursor: pointer;
            margin-top: 20px;
        }

        .bj-read:hover {
            background: #ccc;
        }

        /* CATEGORY FILTERS */

        .bj-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            padding: 20px 0;
            border-top: 1px solid #bbb;
            border-bottom: 1px solid #bbb;
            margin-bottom: 30px;
        }

        .bj-filter {
            background: transparent;
            color: #555;
            border: 1px solid #bbb;
            padding: 12px 18px;
            font-family: inherit;
            font-size: 11px;
            font-weight: 700;
            cursor: pointer;
        }

        .bj-filter.active,
        .bj-filter:hover {
            background: #111;
            color: #fff;
            border-color: #111;
        }

        .bj-count {
            color: #777;
            font-size: 10px;
            letter-spacing: 1.5px;
            margin-bottom: 20px;
        }

        /* ARTICLE CARDS */

        .bj-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 25px;
        }

        .bj-card {
            display: flex;
            flex-direction: column;
            width: 100%;
            min-width: 0;
            padding: 0;
            border: 0;
            background: transparent;
            color: #111;
            text-align: left;
            font-family: inherit;
            cursor: pointer;
        }

        .bj-card-image {
            width: 100%;
            aspect-ratio: 4 / 3;
        }

        .bj-card:hover img {
            transform: scale(1.05);
        }

        .bj-card-content {
            display: flex;
            flex-direction: column;
            flex: 1;
            width: 100%;
            padding: 20px 0;
            border-bottom: 1px solid #bbb;
        }

        .bj-card-meta {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            font-size: 9px;
            font-weight: 700;
            color: #777;
            text-transform: uppercase;
        }

        .bj-card-title {
            display: block;
            font-size: clamp(22px, 3vw, 34px);
            font-weight: 900;
            font-style: italic;
            line-height: 1;
            letter-spacing: -.035em;
            margin: 18px 0 12px;
        }

        .bj-card-description {
            display: block;
            font-size: 13px;
            line-height: 1.7;
            color: #555;
            margin-bottom: 20px;
        }

        .bj-card-link {
            display: flex;
            justify-content: space-between;
            margin-top: auto;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 1px;
        }

        /* MEMBERSHIP CONTRIBUTION */

        .bj-contribute {
            display: grid;
            grid-template-columns: 1.2fr 1fr;
            align-items: center;
            gap: 40px;
            background: #111;
            color: #fff;
            padding: 45px;
            margin-top: 65px;
        }

        .bj-contribute .bj-contribute-title {
            font-size: clamp(30px, 5vw, 60px);
            font-weight: 900;
            font-style: italic;
            line-height: 1;
            letter-spacing: -.04em;
            color: #fff;
            margin: 15px 0 0;
        }

        .bj-contribute p {
            color: #bbb;
            font-size: 14px;
            line-height: 1.8;
        }

        .bj-join {
            display: flex;
            justify-content: space-between;
            background: #eeede8;
            color: #111 !important;
            text-decoration: none;
            padding: 18px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1px;
        }

        /* ARTICLE READING POPUP */

        .bj-dialog {
            width: min(1000px, 96vw);
            max-height: 94vh;
            margin: auto;
            padding: 0;
            border: 0;
            background: #eeede8;
            color: #111;
            overflow-y: auto;
            text-align: left;
        }

        .bj-dialog::backdrop {
            background: rgba(0,0,0,.85);
            backdrop-filter: blur(5px);
        }

        .bj-dialog-header {
            position: sticky;
            top: 0;
            z-index: 5;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #111;
            color: #fff;
            padding: 18px 25px;
            font-size: 11px;
            letter-spacing: 2px;
        }

        .bj-close {
            background: transparent;
            border: 1px solid #555;
            color: #fff;
            width: 38px;
            height: 38px;
            font-size: 24px;
            cursor: pointer;
        }

        .bj-reading-progress {
            position: sticky;
            top: 74px;
            height: 3px;
            background: #ccc;
            z-index: 5;
        }

        .bj-reading-progress span {
            display: block;
            height: 100%;
            width: 0;
            background: #111;
        }

        .bj-article-cover {
            position: relative;
            height: 320px;
            overflow: hidden;
            background: #222;
        }

        .bj-article-cover img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: grayscale(100%);
        }

        .bj-article-body {
            max-width: 760px;
            padding: 45px 35px;
            margin: auto;
        }

        .bj-dialog .bj-article-title {
            font-size: clamp(35px, 6vw, 75px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.05em;
            line-height: .95;
            color: #111;
            margin: 25px 0;
        }

        .bj-article-intro {
            font-size: 20px;
            line-height: 1.6;
            color: #666;
            border-bottom: 1px solid #bbb;
            padding-bottom: 30px;
            margin-bottom: 30px;
        }

        .bj-article-text {
            font-size: 17px;
            line-height: 1.95;
            color: #333;
        }

        .bj-article-signature {
            border-top: 1px solid #bbb;
            padding-top: 25px;
            margin-top: 35px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 2px;
        }

        .bj-dialog-nav {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            border-top: 1px solid #bbb;
            padding: 25px;
        }

        .bj-nav {
            background: #111;
            color: #fff;
            border: 0;
            padding: 15px;
            font-family: inherit;
            font-size: 10px;
            cursor: pointer;
        }

        .bj-section button:focus-visible,
        .bj-section a:focus-visible,
        .bj-dialog button:focus-visible {
            outline: 2px solid #888;
            outline-offset: 4px;
        }

        /* RESPONSIVE DESIGN */

        @media (max-width: 950px) {

            .bj-grid {
                grid-template-columns: repeat(2, 1fr);
            }

            .bj-feature,
            .bj-contribute {
                grid-template-columns: 1fr;
            }

            .bj-feature-image {
                min-height: 300px;
            }

        }

        @media (max-width: 600px) {

            .bj-section {
                padding: 50px 5% !important;
            }

            .bj-grid {
                grid-template-columns: 1fr;
            }

            .bj-feature-content,
            .bj-contribute {
                padding: 25px;
            }

            .bj-feature-image {
                min-height: 240px;
            }

            .bj-article-cover {
                height: 220px;
            }

            .bj-article-body {
                padding: 30px 22px;
            }

            .bj-article-text {
                font-size: 15px;
            }

            .bj-filter {
                padding: 10px 12px;
                font-size: 10px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .bj-section img {
                transition: none;
            }

        }

        /* =====================================
           REFERENCE COBALT & OFF-WHITE THEME
        ===================================== */

        .bj-section {
            max-width: 1440px;
            margin: 0 auto;
            background: var(--bg-canvas, #F4F5F7) !important;
            color: var(--ink, #0B0D12) !important;
            padding: 88px 4% !important;
        }

        .bj-topline {
            font-family: var(--font-mono, monospace);
            color: var(--cobalt, #0044FF) !important;
            letter-spacing: 0.14em;
        }

        .bj-title span {
            color: var(--ink-muted, #7A818E) !important;
        }

        .bj-description {
            color: var(--ink-secondary, #4B5260) !important;
        }

        .bj-feature {
            background: #FFFFFF !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: var(--radius-xl, 28px) !important;
            overflow: hidden;
            box-shadow: var(--shadow-md);
        }

        .bj-feature-image {
            background: var(--cobalt-gradient) !important;
        }

        .bj-feature-image img {
            filter: saturate(0.92) contrast(1.06) !important;
        }

        .bj-label {
            font-family: var(--font-mono, monospace);
            color: var(--cobalt, #0044FF) !important;
            letter-spacing: 0.14em;
        }

        .bj-read,
        .bj-join {
            background: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
            border-radius: 999px !important;
            border: 0 !important;
            padding: 13px 24px !important;
            transition: transform 0.25s var(--ease-out), background 0.25s ease;
        }

        .bj-read:hover,
        .bj-join:hover {
            background: var(--cobalt, #0044FF) !important;
            transform: translateY(-2px);
        }

        .bj-filters {
            gap: 8px !important;
        }

        .bj-filter {
            background: #FFFFFF !important;
            color: var(--ink-secondary, #4B5260) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: 999px !important;
            padding: 10px 20px !important;
            font-weight: 700 !important;
            transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }

        .bj-filter:hover {
            border-color: var(--ink, #0B0D12) !important;
            color: var(--ink, #0B0D12) !important;
        }

        .bj-filter.active,
        .bj-filter[aria-pressed="true"] {
            background: var(--bg-obsidian, #0B0D12) !important;
            border-color: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
        }

        .bj-count {
            color: var(--ink-muted, #7A818E) !important;
        }

        .bj-card {
            background: #FFFFFF !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: var(--radius-lg, 24px) !important;
            overflow: hidden;
            box-shadow: var(--shadow-sm);
            transition: transform 0.35s var(--ease-out), border-color 0.25s ease, box-shadow 0.35s ease;
        }

        .bj-card:hover {
            transform: translateY(-5px);
            border-color: var(--cobalt, #0044FF) !important;
            box-shadow: var(--shadow-md);
        }

        .bj-card-image {
            background: var(--cobalt-gradient) !important;
        }

        .bj-card-image img {
            filter: saturate(0.9) contrast(1.06) !important;
        }

        .bj-card-meta {
            color: var(--cobalt, #0044FF) !important;
            font-family: var(--font-mono, monospace);
        }

        .bj-card-description {
            color: var(--ink-secondary, #4B5260) !important;
        }

        .bj-card-link {
            color: var(--ink, #0B0D12) !important;
            font-weight: 700;
        }

        .bj-contribute {
            background: var(--cobalt-gradient, linear-gradient(135deg, #0D52FF, #001B6B)) !important;
            border-radius: var(--radius-xl, 28px) !important;
            color: #FFFFFF !important;
            border: 0 !important;
            box-shadow: var(--shadow-lg);
        }

        .bj-contribute * {
            color: #FFFFFF !important;
        }

        .bj-contribute .bj-join {
            background: #FFFFFF !important;
            color: var(--ink, #0B0D12) !important;
        }

        .bj-contribute .bj-join:hover {
            background: #E8EEFF !important;
            color: var(--cobalt, #0044FF) !important;
        }

        .bj-dialog {
            border-radius: var(--radius-xl, 28px) !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            background: #FFFFFF !important;
            color: var(--ink, #0B0D12) !important;
            overflow: hidden;
        }

        .bj-dialog-header {
            background: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
        }

        .bj-reading-progress {
            background: var(--cobalt, #0044FF) !important;
        }

        .bj-close {
            border-radius: 50% !important;
        }

        .bj-nav {
            border-radius: 999px !important;
        }

    `;

    document.head.appendChild(style);

    function initialiseJournal() {

        let section = document.querySelector(
            "section#journal, section.journal"
        );

        if (!section) {

            section = document.createElement("section");

            const anchor = document.querySelector("#join")
                || document.querySelector("footer");

            if (anchor) {
                anchor.before(section);
            } else {
                document.body.appendChild(section);
            }

        }

        section.id = "journal";
        section.className = "bj-section";

        function imageHTML(article, index) {

            return `
                <span class="bj-image-fallback"
                    aria-hidden="true">
                    BACK’EM / 0${index + 1}
                </span>

                <img
                    src="${article.image}"
                    alt=""
                    loading="lazy">
            `;

        }

        const featured = articles[0];

        section.innerHTML = `

            <div class="bj-topline">
                <span>BACK’EM / EDITORIAL</span>
                <span>VOL. 01</span>
            </div>

            <h2 class="bj-title">
                THE JOURNAL.
            </h2>

            <h3 class="bj-subtitle">
                SPORT. CULTURE. PERSPECTIVE.
            </h3>

            <p class="bj-description">
                Stories, ideas and perspectives
                from the world of sport.
                Exploring the culture, knowledge
                and experiences that shape
                the athlete.
            </p>

            <div class="bj-feature">

                <div class="bj-feature-image">
                    ${imageHTML(featured, 0)}
                </div>

                <div class="bj-feature-content">

                    <span class="bj-label">
                        FEATURED EDITORIAL
                        / ATHLETE CULTURE
                    </span>

                    <h3 class="bj-feature-title">
                        ${featured.title}
                    </h3>

                    <p>
                        ${featured.description}
                    </p>

                    <span class="bj-label">
                        BACK’EM EDITORIAL
                        / ${featured.time}
                    </span>

                    <button
                        type="button"
                        class="bj-read"
                        data-article="0">

                        READ THE STORY
                        <span>↗</span>

                    </button>

                </div>

            </div>

            <div class="bj-filters">

                ${categories.map((category, index) => `
                    <button
                        type="button"
                        class="bj-filter
                        ${index === 0 ? "active" : ""}"
                        data-category="${category}"
                        aria-pressed="${index === 0}">

                        ${category.toUpperCase()}

                    </button>
                `).join("")}

            </div>

            <div
                class="bj-count"
                id="bj-count"
                aria-live="polite">
            </div>

            <div
                class="bj-grid"
                id="bj-grid">
            </div>

            <div class="bj-contribute">

                <div>

                    <span class="bj-label">
                        THE COMMUNITY EDITION
                    </span>

                    <h3 class="bj-contribute-title">
                        YOUR PERSPECTIVE.
                        YOUR STORY.
                    </h3>

                </div>

                <div>

                    <p>
                        Every athlete has a perspective
                        worth exploring.

                        In future editions, BACK’EM
                        members will have opportunities
                        to contribute their ideas,
                        experiences and stories
                        to the Journal.
                    </p>

                    <a href="#join" class="bj-join">

                        BECOME A BACK’EM ATHLETE

                        <span>↗</span>

                    </a>

                </div>

            </div>

            <dialog
                class="bj-dialog"
                id="bj-dialog"
                aria-labelledby="bj-article-title">

                <div class="bj-dialog-header">

                    <span>
                        BACK’EM / THE JOURNAL
                    </span>

                    <button
                        type="button"
                        class="bj-close"
                        aria-label="Close article">

                        ×

                    </button>

                </div>

                <div class="bj-reading-progress">
                    <span id="bj-progress"></span>
                </div>

                <div id="bj-article"></div>

                <div class="bj-dialog-nav">

                    <button
                        type="button"
                        class="bj-nav"
                        id="bj-prev">

                        ← PREVIOUS STORY

                    </button>

                    <button
                        type="button"
                        class="bj-nav"
                        id="bj-next">

                        NEXT STORY →

                    </button>

                </div>

            </dialog>

        `;

        const grid = section.querySelector("#bj-grid");
        const count = section.querySelector("#bj-count");
        const dialog = section.querySelector("#bj-dialog");
        const articleBody = section.querySelector("#bj-article");
        const progress = section.querySelector("#bj-progress");

        let currentArticle = 0;
        let previousFocus = null;

        function handleImages(container) {

            container.querySelectorAll("img").forEach(img => {

                const hideImage = () => {
                    img.style.display = "none";
                };

                img.addEventListener("error", hideImage);

                if (img.complete && img.naturalWidth === 0) {
                    hideImage();
                }

            });

        }

        function renderArticles(category) {

            const filtered = articles
                .map((article, index) => ({
                    ...article,
                    index
                }))
                .filter(article =>
                    category === "All"
                    || article.category === category
                );

            count.textContent =
                `${filtered.length} STORIES / ${category.toUpperCase()}`;

            grid.innerHTML = filtered.map(article => `

                <button
                    type="button"
                    class="bj-card"
                    data-article="${article.index}"
                    aria-haspopup="dialog">

                    <span class="bj-card-image">

                        ${imageHTML(article, article.index)}

                    </span>

                    <span class="bj-card-content">

                        <span class="bj-card-meta">

                            <span>${article.category}</span>
                            <span>${article.time}</span>

                        </span>

                        <strong class="bj-card-title">
                            ${article.title}
                        </strong>

                        <span class="bj-card-description">
                            ${article.description}
                        </span>

                        <span class="bj-card-link">

                            READ STORY
                            <span>↗</span>

                        </span>

                    </span>

                </button>

            `).join("");

            handleImages(grid);

        }

        function updateProgress() {

            const total =
                dialog.scrollHeight - dialog.clientHeight;

            const percentage = total > 0
                ? dialog.scrollTop / total * 100
                : 100;

            progress.style.width = `${percentage}%`;

        }

        function showArticle(index) {

            currentArticle =
                (index + articles.length) % articles.length;

            const article = articles[currentArticle];

            articleBody.innerHTML = `

                <div class="bj-article-cover">

                    ${imageHTML(article, currentArticle)}

                </div>

                <article class="bj-article-body">

                    <span class="bj-label">

                        ${article.category.toUpperCase()}
                        / ${article.time}

                    </span>

                    <h2
                        class="bj-article-title"
                        id="bj-article-title">

                        ${article.title}

                    </h2>

                    <div class="bj-article-intro">

                        ${article.description}

                    </div>

                    <div class="bj-article-text">

                        ${article.content.map(paragraph => `
                            <p>${paragraph}</p>
                        `).join("")}

                    </div>

                    <div class="bj-article-signature">

                        BACK’EM EDITORIAL<br><br>

                        FOR THE ATHLETE IN YOU.

                    </div>

                </article>

            `;

            handleImages(articleBody);

            dialog.scrollTop = 0;

            updateProgress();

        }

        section.addEventListener("click", event => {

            const filter =
                event.target.closest(".bj-filter");

            if (filter) {

                section.querySelectorAll(
                    ".bj-filter"
                ).forEach(button => {

                    const active = button === filter;

                    button.classList.toggle(
                        "active",
                        active
                    );

                    button.setAttribute(
                        "aria-pressed",
                        String(active)
                    );

                });

                renderArticles(filter.dataset.category);

                return;

            }

            const articleButton =
                event.target.closest("[data-article]");

            if (articleButton) {

                previousFocus = articleButton;

                showArticle(
                    Number(articleButton.dataset.article)
                );

                dialog.showModal();

                dialog.scrollTop = 0;

                updateProgress();

                dialog.querySelector(".bj-close").focus();

            }

        });

        section.querySelector(".bj-close")
            .addEventListener("click", () => {

                dialog.close();

            });

        section.querySelector("#bj-prev")
            .addEventListener("click", () => {

                showArticle(currentArticle - 1);

            });

        section.querySelector("#bj-next")
            .addEventListener("click", () => {

                showArticle(currentArticle + 1);

            });

        dialog.addEventListener(
            "scroll",
            updateProgress
        );

        dialog.addEventListener("close", () => {

            if (previousFocus) {
                previousFocus.focus({
                    preventScroll: true
                });
            }

        });

        dialog.addEventListener("click", event => {

            if (event.target !== dialog) return;

            const bounds = dialog.getBoundingClientRect();

            if (
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom
            ) {
                dialog.close();
            }

        });

        renderArticles("All");

        handleImages(section);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseJournal
        );

    } else {

        initialiseJournal();

    }

})();
