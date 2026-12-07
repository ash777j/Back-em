
(() => {

    const config = {

        instagram: "https://www.instagram.com/backem.club?gwpx=MTZzMGlsemo2cHZyMg==",
        linkedin: "https://www.linkedin.com/company/backem/",
        email: "contact@backem.in",
        privacy: "",
        terms: ""

    };

    const style = document.createElement("style");

    style.textContent = `

        .bf-footer {
            background: #e5e3dc;
            color: #111;
            padding: 65px 6% 25px !important;
            text-align: left;
        }

        .bf-footer * {
            box-sizing: border-box;
        }

        .bf-topline {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            font-size: 10px;
            letter-spacing: 2px;
            color: #777;
            margin-bottom: 35px;
        }

        .bf-footer .bf-title {
            font-size: clamp(45px, 8vw, 115px);
            font-weight: 900;
            font-style: italic;
            letter-spacing: -.06em;
            line-height: .95;
            color: #111;
            margin: 0 0 25px;
        }

        .bf-description {
            max-width: 550px;
            font-size: 15px;
            line-height: 1.8;
            color: #666;
            margin-bottom: 40px;
        }

        .bf-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1.3fr;
            gap: 35px;
            border-top: 1px solid #aaa;
            border-bottom: 1px solid #aaa;
            padding: 40px 0;
        }

        .bf-heading {
            display: block;
            font-size: 11px;
            font-weight: 900;
            letter-spacing: 1px;
            color: #111;
            margin-bottom: 22px;
        }

        .bf-links {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
        }

        .bf-footer .bf-link {
            font-size: 13px;
            line-height: 1.5;
            color: #555;
            text-decoration: none;
            transition: color .2s;
        }

        .bf-footer .bf-link:hover {
            color: #111;
            text-decoration: underline;
        }

        .bf-socials {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 15px;
        }

        .bf-social {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 42px;
            height: 42px;
            border: 1px solid #aaa;
            color: #111;
            font-size: 12px;
            font-weight: 800;
            text-decoration: none;
            transition: background .2s, color .2s;
        }

        a.bf-social:hover {
            background: #111;
            color: #fff;
        }

        .bf-social.disabled {
            opacity: .4;
        }

        .bf-social svg {
            width: 20px;
            height: 20px;
        }

        .bf-small {
            display: block;
            font-size: 11px;
            color: #777;
            line-height: 1.7;
        }

        .bf-footer .bf-join {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            background: #111;
            color: #fff;
            padding: 18px;
            margin-top: 20px;
            text-decoration: none;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: .5px;
        }

        .bf-footer .bf-join:hover {
            background: #333;
        }

        .bf-wordmark {
            width: 100%;
            overflow: hidden;
            margin-top: 35px;
        }

        .bf-wordmark svg {
            display: block;
            width: 100%;
            height: auto;
        }

        .bf-tagline {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            font-size: 11px;
            font-weight: 900;
            letter-spacing: 1.5px;
            margin: 15px 0 30px;
        }

        .bf-bottom {
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            align-items: center;
            gap: 20px;
            border-top: 1px solid #aaa;
            padding-top: 25px;
        }

        .bf-copyright {
            font-size: 11px;
            color: #777;
            text-align: center;
        }

        .bf-bottom .bf-back-top {
            justify-self: end;
        }

        .bf-legal {
            display: flex;
            flex-wrap: wrap;
            gap: 18px;
            align-items: center;
        }

        .bf-legal a,
        .bf-legal span {
            font-size: 11px;
            color: #666;
            text-decoration: none;
        }

        .bf-legal a:hover {
            text-decoration: underline;
        }

        .bf-legal .bf-pending {
            color: #888;
        }

        .bf-back-top {
            display: flex;
            align-items: center;
            gap: 10px;
            background: transparent;
            color: #111;
            border: 1px solid #aaa;
            padding: 12px;
            font-family: inherit;
            font-size: 10px;
            font-weight: 800;
            cursor: pointer;
        }

        .bf-back-top:hover {
            background: #111;
            color: #fff;
        }

        .bf-footer a:focus-visible,
        .bf-footer button:focus-visible {
            outline: 2px solid #555;
            outline-offset: 4px;
        }

        @media (max-width: 1000px) {

            .bf-grid {
                grid-template-columns: 1fr 1fr;
                gap: 35px;
            }

        }

        @media (max-width: 600px) {

            .bf-footer {
                padding: 45px 5% 25px !important;
            }

            .bf-grid {
                gap: 30px 15px;
            }

            .bf-heading {
                font-size: 10px;
            }

            .bf-footer .bf-link {
                font-size: 12px;
            }

            .bf-footer .bf-join {
                padding: 12px;
                font-size: 10px;
            }

            #bf-contact {
                margin-bottom: 0 !important;
                word-break: break-word;
            }

            /* Phones: drop "Explore"; Policies & Terms, Follow the movement and
               Connect with us share a single row */
            .bf-grid {
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 30px 12px;
            }

            .bf-grid > div:first-child {
                display: none;
            }

            .bf-grid .bf-heading {
                font-size: 9px;
                letter-spacing: .5px;
                margin-bottom: 16px;
            }

            .bf-grid .bf-socials {
                gap: 6px;
            }

            .bf-grid .bf-social {
                width: 36px;
                height: 36px;
            }

            .bf-grid .bf-social svg {
                width: 17px;
                height: 17px;
            }

            #bf-contact {
                font-size: 11px;
                overflow-wrap: anywhere;
            }

            .bf-tagline {
                font-size: 8px;
                letter-spacing: .5px;
            }

            .bf-bottom {
                grid-template-columns: 1fr;
                justify-items: center;
                text-align: center;
            }

            .bf-bottom .bf-back-top {
                justify-self: center;
            }

            .bf-bottom > .bf-spacer {
                display: none;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .bf-footer * {
                transition: none !important;
            }

        }

        /* =====================================
           REFERENCE MINIMALIST OFF-WHITE FOOTER
        ===================================== */

        .bf-footer {
            background: var(--bg-canvas, #F4F5F7) !important;
            color: var(--ink, #0B0D12) !important;
            border-top: 1px solid var(--border-subtle, #E2E5EB) !important;
            padding: 64px 4% 40px !important;
        }

        .bf-footer > * {
            max-width: 1440px;
            margin-left: auto;
            margin-right: auto;
        }

        .bf-topline {
            font-family: var(--font-mono, monospace);
            color: var(--ink-muted, #7A818E) !important;
            letter-spacing: 0.14em;
        }

        .bf-title {
            color: var(--ink, #0B0D12) !important;
        }

        .bf-title span {
            color: var(--ink-muted, #7A818E) !important;
        }

        .bf-description {
            color: var(--ink-secondary, #4B5260) !important;
        }

        .bf-join {
            background: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
            border-radius: 999px !important;
            border: 0 !important;
            padding: 14px 26px !important;
        }

        .bf-join:hover {
            background: var(--cobalt, #0044FF) !important;
            color: #FFFFFF !important;
        }

        .bf-grid {
            border-top: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-bottom: 1px solid var(--border-subtle, #E2E5EB) !important;
        }

        .bf-heading {
            color: var(--ink, #0B0D12) !important;
        }

        .bf-link,
        .bf-small {
            color: var(--ink-secondary, #4B5260) !important;
        }

        .bf-link:hover {
            color: var(--cobalt, #0044FF) !important;
        }

        .bf-social {
            background: #FFFFFF !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: 50% !important;
            color: var(--ink, #0B0D12) !important;
        }

        .bf-social:hover {
            background: var(--cobalt, #0044FF) !important;
            border-color: var(--cobalt, #0044FF) !important;
            color: #FFFFFF !important;
        }

        .bf-wordmark svg path,
        .bf-wordmark svg text {
            fill: var(--ink, #0B0D12) !important;
        }

        .bf-tagline,
        .bf-copyright,
        .bf-legal a,
        .bf-legal span {
            color: var(--ink-muted, #7A818E) !important;
        }

        .bf-back-top {
            background: #FFFFFF !important;
            border: 1px solid var(--border-subtle, #E2E5EB) !important;
            border-radius: 999px !important;
            color: var(--ink, #0B0D12) !important;
            padding: 10px 18px !important;
        }

        .bf-back-top:hover {
            background: var(--bg-obsidian, #0B0D12) !important;
            border-color: var(--bg-obsidian, #0B0D12) !important;
            color: #FFFFFF !important;
        }

        /* =====================================
           PRIVACY POLICY POP-UP
        ===================================== */

        .bf-footer button.bf-link {
            background: none !important;
            border: 0 !important;
            padding: 0 !important;
            font-family: var(--font-body, inherit) !important;
            font-size: 13px !important;
            line-height: 1.5 !important;
            font-weight: 500 !important;
            letter-spacing: 0 !important;
            text-align: left;
            cursor: pointer;
        }

        dialog.bf-policy {
            width: min(720px, 92vw);
            max-height: 86vh;
            margin: auto;
            padding: 0;
            border: 0;
            border-radius: 24px;
            background: #FFFFFF;
            color: var(--ink, #0B0D12);
            box-shadow: 0 30px 80px rgba(0, 20, 82, 0.35);
            overflow: hidden;
        }

        dialog.bf-policy[open] {
            display: flex;
            flex-direction: column;
        }

        dialog.bf-policy::backdrop {
            background: rgba(0, 20, 82, 0.55);
            backdrop-filter: blur(4px);
        }

        .bf-policy-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            padding: 22px 28px;
            background: #EAF1FF;
            border-bottom: 1px solid rgba(0, 68, 255, 0.14);
        }

        .bf-policy-head h2 {
            margin: 0;
            font-size: clamp(20px, 3vw, 26px);
        }

        .bf-policy-close {
            flex-shrink: 0;
            width: 38px;
            height: 38px;
            border: 1px solid rgba(0, 68, 255, 0.2);
            border-radius: 50%;
            background: #FFFFFF;
            color: var(--ink, #0B0D12);
            font-size: 20px;
            line-height: 1;
            cursor: pointer;
        }

        .bf-policy-close:hover {
            background: var(--cobalt, #0044FF);
            border-color: var(--cobalt, #0044FF);
            color: #FFFFFF;
        }

        .bf-policy-body {
            overflow-y: auto;
            padding: 24px 28px 32px;
            font-size: 14px;
            line-height: 1.75;
            color: var(--ink-secondary, #4B5260);
        }

        .bf-policy-body h3 {
            margin: 26px 0 10px;
            font-size: 17px;
            color: var(--ink, #0B0D12);
        }

        .bf-policy-body h3:first-child {
            margin-top: 0;
        }

        .bf-policy-body p {
            margin: 0 0 12px;
        }

        .bf-policy-body strong {
            color: var(--ink, #0B0D12);
        }

        .bf-policy-body a {
            color: var(--cobalt, #0044FF);
            font-weight: 600;
        }


        /* FOOTER LAYOUT: Policies on the left, Follow on the right,
           Connect with us gets the free space in between */

        .bf-grid {
            grid-template-columns: 1fr 1fr 1.6fr auto !important;
            column-gap: 48px !important;
        }

        .bf-grid > div:nth-child(2) {
            justify-self: start;
        }

        .bf-grid > div:nth-child(3) {
            justify-self: center;
            text-align: left;
        }

        .bf-grid > div:last-child {
            justify-self: end;
            text-align: right;
        }

        .bf-grid > div:last-child .bf-socials {
            justify-content: flex-end;
            flex-wrap: nowrap;
        }

        @media (max-width: 1000px) {
            .bf-grid {
                grid-template-columns: 1fr 1fr !important;
            }
            .bf-grid > div:nth-child(3) {
                justify-self: start;
            }
        }

        @media (max-width: 600px) {
            .bf-grid {
                grid-template-columns: auto minmax(0, 1fr) auto !important;
                column-gap: 16px !important;
            }
            .bf-grid > div:nth-child(2) {
                justify-self: start;
                text-align: left;
            }
            .bf-grid > div:nth-child(3) {
                justify-self: center;
                text-align: center;
                padding: 0 4px;
            }
            .bf-grid > div:last-child {
                justify-self: end;
                text-align: right;
            }
        }


        /* CONTACT EMAIL: always one line, never broken */

        #bf-contact,
        .bf-footer #bf-contact {
            white-space: nowrap !important;
            word-break: keep-all !important;
            overflow-wrap: normal !important;
        }

        @media (max-width: 600px) {
            .bf-grid {
                grid-template-columns: auto minmax(max-content, 1fr) auto !important;
                column-gap: 10px !important;
            }
            #bf-contact {
                font-size: 11px !important;
                overflow-wrap: normal !important;
                word-break: keep-all !important;
            }
        }

        @media (max-width: 380px) {
            #bf-contact {
                font-size: 10px !important;
            }
            .bf-grid .bf-social {
                width: 32px !important;
                height: 32px !important;
            }
            .bf-grid .bf-socials {
                gap: 4px !important;
            }
        }

    `;

    document.head.appendChild(style);


    function initialiseFooter() {

        let footer = document.querySelector("footer");

        if (!footer) {

            footer = document.createElement("footer");
            document.body.appendChild(footer);

        }

        footer.className = "bf-footer";
        footer.id = "footer";

        footer.innerHTML = `

            <div class="bf-topline">

                <span>BACK’EM / THE MOVEMENT</span>

                <span>INDIA</span>

            </div>

            <h2 class="bf-title">

                THE FUTURE<br>
                BELONGS TO<br>
                THE ATHLETE.

            </h2>

            <p class="bf-description">

                Built around athletes.
                Inspired by their journeys.
                Shaped together.

            </p>

            <div class="bf-grid">

                <div>

                    <strong class="bf-heading">
                        EXPLORE
                    </strong>

                    <div class="bf-links">

                        <a class="bf-link" href="#story">
                            Our Story
                        </a>

                        <a class="bf-link" href="#founding">
                            Founding 20
                        </a>

                        <a class="bf-link" href="#unseen">
                            The Unseen Athlete
                        </a>

                        <a class="bf-link" href="#voices">
                            Voices of Athletes
                        </a>

                    </div>

                </div>

                <div>

                    <strong class="bf-heading">
                        POLICIES &amp; TERMS
                    </strong>

                    <div class="bf-links">

<span id="bf-community-legal" style="display: contents;"></span>

                    </div>

                </div>

                <div>

                    <strong class="bf-heading">
                        CONNECT WITH US
                    </strong>

                    <p class="bf-small" id="bf-contact" style="margin: 0 0 18px;"></p>

                </div>

                <div>

                    <strong class="bf-heading">
                        FOLLOW THE MOVEMENT
                    </strong>

                    <div class="bf-socials"
                        id="bf-socials">
                    </div>


                </div>

            </div>

            <div class="bf-bottom">

                <span class="bf-spacer" aria-hidden="true"></span>

                <span class="bf-copyright">

                    © ${new Date().getFullYear()} BACK’EM

                </span>

                <button
                    type="button"
                    class="bf-back-top"
                    id="bf-back-top">

                    BACK TO TOP ↑

                </button>

            </div>

        `;


        // SOCIAL MEDIA LINKS

        const socials = [

            {
                name: "Instagram",
                url: config.instagram,
                icon: `
                    <svg viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8">
                        <rect x="3" y="3"
                            width="18" height="18"
                            rx="5"/>
                        <circle cx="12" cy="12" r="4"/>
                        <circle cx="17.5" cy="6.5"
                            r="1" fill="currentColor"/>
                    </svg>
                `
            },

            {
                name: "LinkedIn",
                url: config.linkedin,
                icon: `
                    <svg viewBox="0 0 24 24"
                        fill="currentColor">
                        <rect x="3" y="9"
                            width="4" height="12"/>
                        <circle cx="5" cy="5" r="2"/>
                        <path d="M10 9 H14 V11
                            C17 7 22 9 22 14
                            V21 H18 V15
                            C18 11 14 12 14 15
                            V21 H10 Z"/>
                    </svg>
                `
            }

        ];

        function validURL(value) {

            try {

                const url = new URL(value);

                return url.protocol === "https:"
                    ? url.href
                    : null;

            } catch {

                return null;

            }

        }

        const socialContainer =
            footer.querySelector("#bf-socials");

        let activeSocials = 0;

        socials.forEach(social => {

            const url = validURL(social.url);

            const element = document.createElement(
                url ? "a" : "span"
            );

            element.className = "bf-social";
            element.innerHTML = social.icon;

            if (url) {

                element.href = url;
                element.target = "_blank";
                element.rel = "noopener noreferrer";

                element.setAttribute(
                    "aria-label",
                    social.name
                );

                activeSocials++;

            } else {

                element.classList.add("disabled");

                element.setAttribute(
                    "aria-label",
                    social.name + " — coming soon"
                );

                element.title =
                    social.name + " — coming soon";

            }

            socialContainer.appendChild(element);

        });



        // PRIVACY POLICY, TERMS & CONDITIONS (under COMMUNITY)

        const communityLegal =
            footer.querySelector("#bf-community-legal");

        // Pop-up builder (Privacy Policy and Terms & Conditions)

        function createPopup(id, title, bodyHTML) {

            const dialog = document.createElement("dialog");

            dialog.className = "bf-policy";
            dialog.setAttribute("aria-labelledby", id + "-title");

            dialog.innerHTML = `

                <div class="bf-policy-head">

                    <h2 id="${id}-title">${title}</h2>

                    <button type="button"
                            class="bf-policy-close"
                            aria-label="Close ${title}">
                        ×
                    </button>

                </div>

                <div class="bf-policy-body">${bodyHTML}</div>

            `;

            document.body.appendChild(dialog);

            dialog.querySelector(".bf-policy-close")
                .addEventListener("click", () => dialog.close());

            // Click on the dimmed backdrop closes the pop-up
            dialog.addEventListener("click", event => {

                if (event.target === dialog) dialog.close();

            });

            return dialog;

        }

        const privacyBody = `

                <h3>1. Information We Collect on the Website</h3>

                <p><strong>Registration Submissions:</strong> Full name, email address, sport or training discipline, experience level, city or region, age or date of birth where collected for eligibility/age checks, and optional training notes submitted on registration forms.</p>

                <p><strong>Athlete Voices &amp; Founding 20 Submissions:</strong> Photographs, quotes, training stories, and profile details voluntarily provided by featured athletes with their permission for display on <a href="https://backem.in">https://backem.in</a>.</p>

                <p><strong>Direct Inquiries &amp; External Social Links:</strong> Messages sent to <a href="mailto:contact@backem.in">contact@backem.in</a>. Clicking links to LinkedIn or Instagram takes you to third-party platforms governed by their own privacy policies.</p>

                <p><strong>Technical &amp; Usage Logs:</strong> Standard browser, device, referral, and page-visit telemetry needed to keep the website secure, stable, and functional.</p>

                <h3>2. How We Use Website Information</h3>

                <p>We process website information to review and manage athlete registrations and Back'em Athlete Community updates, publish and maintain Athlete Voices and Founding 20 profiles with participant permission, respond to questions or requests sent to <a href="mailto:contact@backem.in">contact@backem.in</a>, and maintain site security and reliability.</p>

                <h3>3. Under-18 Visitors &amp; Registrations</h3>

                <p>Anyone under 18 years of age must provide accurate age information and may have personal data processed on <a href="https://backem.in">https://backem.in</a> only with appropriate parent or legal guardian consent and verification where required by applicable law. Where an under-18 registration is processed, we avoid non-essential behavioural tracking or targeted profiling.</p>

                <h3>4. Sharing, Retention, Security &amp; Your Rights</h3>

                <p>We do not sell personal data. We may share limited information with hosting, form, email, or security service providers acting for Back'em under confidentiality commitments, or where required by law.</p>

                <p>Featured Athlete Voices and Founding 20 profiles remain displayed while part of the site showcase unless updated or removed upon request; registration records are retained only as long as reasonably needed for community administration, support, or legal compliance.</p>

                <p>To request access, correction, deletion of your registration entry, or removal of a featured photograph or story, contact <a href="mailto:contact@backem.in">contact@backem.in</a>.</p>

`;

        const termsBody = `
                <h3>1. Purpose of This Website</h3>

                <p>This website introduces Back'em, presents Athlete Voices and Founding 20 Athletes stories and photographs, and allows prospective members to register for Back'em Athlete Community access. Submitting a registration form on <a href="https://backem.in">https://backem.in</a> does not guarantee immediate approval, onboarding, or access to any future community cohort or program.</p>

                <h3>2. Eligibility &amp; Registration Accuracy</h3>

                <p>You agree to provide accurate, truthful, and current information when submitting your athlete registration. You must not impersonate another person or submit another individual's photograph, story, or personal details without their explicit permission.</p>

                <p>If you are under 18 years of age, you must accurately state your age and have a parent or legal guardian review and accept these Terms and the Website Privacy Policy where required by applicable law.</p>

                <h3>3. Athlete Voices &amp; Founding 20 Content</h3>

                <p>Photographs, quotes, and stories featured under Athlete Voices and Founding 20 Athletes are shared for community storytelling and editorial display on <a href="https://backem.in">https://backem.in</a>. Views expressed in featured athlete stories belong to the respective contributors and represent personal training perspectives rather than medical, physiological, or professional coaching advice.</p>

                <h3>4. Acceptable Use of the Website</h3>

                <p>You agree not to misuse <a href="https://backem.in">https://backem.in</a>, submit spam or misleading entries, attempt unauthorized access, scrape site content, introduce harmful code, or post defamatory, unlawful, or infringing material. We may decline, suspend, or remove registrations or featured entries if information is inaccurate or these Terms are violated.</p>

                <h3>5. Intellectual Property</h3>

                <p>All Back'em branding, logos, layout, text, and original website design on <a href="https://backem.in">https://backem.in</a> belong to Back'em or its licensors. Featured athletes retain rights to their personal likeness and submissions subject to the permission granted to Back'em to display their photograph and story on the website and linked social channels.</p>

                <h3>6. Disclaimers, Liability, Updates &amp; Governing Law</h3>

                <p>This website and athlete registration are provided on an "as is" and "as available" basis without warranties of any kind. To the fullest extent permitted by law, Back'em is not liable for indirect, incidental, or consequential damages arising from your use of the website or changes to community rollout plans.</p>

                <p>We may update these Terms on <a href="https://backem.in">https://backem.in</a> with a revised effective date. These Terms are governed by the laws of India, subject to the jurisdiction of competent courts in India.</p>

`;

        [
            {
                name: "Privacy Policy",
                popup: createPopup("bf-privacy", "Privacy Policy", privacyBody)
            },
            {
                name: "Terms & Conditions",
                popup: createPopup("bf-terms", "Terms & Conditions", termsBody)
            }
        ].forEach(item => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "bf-link";
            button.textContent = item.name;
            button.setAttribute("aria-haspopup", "dialog");

            button.addEventListener("click", () => {

                item.popup.showModal();
                item.popup.querySelector(".bf-policy-body").scrollTop = 0;

            });

            communityLegal.appendChild(button);

        });


        // CONTACT EMAIL

        const contact = footer.querySelector("#bf-contact");

        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) {

            const mail = document.createElement("a");

            mail.className = "bf-link";
            mail.href = "mailto:" + config.email;
            mail.textContent = config.email;

            contact.appendChild(mail);

        }


        // INTERNAL LINK COMPATIBILITY

        const alternatives = {

            "#story": [
                "#vision",
                "#story",
                "#our-story",
                "section.story"
            ],

            "#unseen": [
                "#unseen",
                "#unseen-athlete"
            ],

            "#voices": [
                "#voices",
                "#voices-of-athletes"
            ],

            "#beyond": [
                "#beyond",
                "#beyond-the-game"
            ]

        };

        footer.querySelectorAll(
            'a[href^="#"]'
        ).forEach(link => {

            const href = link.getAttribute("href");

            const selectors =
                alternatives[href] || [href];

            const target = selectors
                .map(selector =>
                    document.querySelector(selector)
                )
                .find(Boolean);

            if (target) {

                if (!target.id) {

                    target.id = href.substring(1);

                }

                link.href = "#" + target.id;

            } else {

                link.removeAttribute("href");

                link.setAttribute(
                    "aria-disabled",
                    "true"
                );

                link.style.opacity = ".5";

            }

        });


        // BACK TO TOP

        footer.querySelector("#bf-back-top")
            .addEventListener("click", () => {

                const reducedMotion =
                    window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches;

                window.scrollTo({

                    top: 0,

                    behavior: reducedMotion
                        ? "auto"
                        : "smooth"

                });

            });

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseFooter
        );

    } else {

        initialiseFooter();

    }

})();
