
// ==========================================
// BACK'EM — THE FOUNDING 20
// Premium Athlete Experience
// ==========================================

(() => {

    // ======================================
    // ATHLETE DATABASE
    // ======================================

    const athletes = Array.from(
        { length: 20 },
        (_, index) => ({

            id: index + 1,
            confirmed: false,
            name: "",
            image: "",
            sport: "",
            city: "",
            state: "",
            story: "",
            achievements: "",
            shortTermGoals: "",
            longTermGoals: "",
            beyondSport: "",
            communityWords: "",
            instagram: ""

        })
    );


    // Athlete 01 — giri (fill in name, sport, city etc. when ready)
    Object.assign(athletes[6], {
        confirmed: true,
        name: "GIRI",
        image: "giri-athlete.png",imagePosition: "center 35%",
        sport: "Cricket",
        city: "Srikakulam",
        state: "Andhra Pradesh",
        story:
            "Giri from Srikakulam, Andhra Pradesh, who has been pursuing his cricketing journey since 2021. With dedication, discipline, and a strong passion for the game, he has worked towards improving his skills and taking his cricket career to the next level.\n\n" +
            "Throughout his journey, he has travelled across various cricket camps in Hyderabad and Andhra Pradesh, gaining valuable training experience, exposure, and opportunities to develop as a cricketer.",
        achievements:
            "• Represented at the Under-23 cricket level.\n" +
            "• Represented at the Senior District cricket level.\n" +
            "• Gained training experience through multiple cricket camps across Hyderabad and Andhra Pradesh.\n" +
            "• Continuously developing his cricketing skills and competitive experience since 2021.",
        shortTermGoals:
            "With a strong commitment to hard work, consistency, and continuous improvement, Giri aims to progress through higher levels of competitive cricket.",
        longTermGoals:
            "Giri’s ultimate dream is to represent TEAM INDIA at the international level, turning his dream of wearing the Indian jersey into reality.\n\n" +
            "“The journey started in 2021. The dream is to represent India. The hard work continues.”"
    });

    // Athlete 02 — Sidarth Saikumar (add image: "file-name.jpg" when the photo is ready)
    Object.assign(athletes[3], {
        confirmed: true,
        name: "SIDARTH SAIKUMAR",
        image:"sidart-athlete.png",
        sport: "Badminton",
        city: "Chennai",
        state: "Tamil Nadu",
        story:
            "Sidarth Saikumar, from Chennai, has been playing badminton for five years. His journey began in the summer after 12th grade, when he fell in love with the sport playing in his backyard. A former cricketer, he found that badminton gave him a more individual feeling, and that same summer he started professional training to become a better player.\n\n" +
            "Today he works in Bangalore and trains under Anshuman Hazarika Badminton Academy, competing in state and All India ranking tournaments. Earlier, he trained at Udbhav Badminton Academy, travelling 15 km each morning for 5 AM sessions for about a year and a half.",
        achievements:
            "• Tamil Nadu State Rank 35 in badminton.\n" +
            "• Defeated a seeded player in a Tamil Nadu state ranking tournament.\n" +
            "• 2-time All India Corporate winner (organised by Shuttleboi).\n" +
            "• College Zonals winner, 2023, representing CEG, Anna University at the Inter Zonals.\n" +
            "• Chennai District semifinalist, 2022.\n" +
            "• Many local tournament wins and podium finishes.",
        shortTermGoals:
            "To reach the main draw at State and National tournaments in 2027.",
        longTermGoals:
            "To play at the international level and keep climbing higher, with the Olympics as the ultimate goal.",
        beyondSport:
            "Sidarth’s biggest challenge was balancing badminton with an engineering degree, and later with a full-time job in a new city, Bangalore. He has always trusted his own mind over others’ opinions, and extreme discipline and dedication helped him overcome it.\n\n" +
            "For him, being an athlete means discipline, dedication and a never-give-up attitude: “You are going to have a lot of downs, and how you deal with those losses defines you as a person.”"
    });

    // Athlete 03 — Saket Kumar (add image: "file-name.jpg" when the photo is ready)
    Object.assign(athletes[1], {
        confirmed: true,
        name: "SAKET KUMAR",
        image:"Saket-athlete.webp",imagePosition: "center top",
        sport: "Volleyball",
        city: "Bhagalpur",
        state: "Bihar",
        story:
            "Saket Kumar, from Bhagalpur, Bihar, has been playing volleyball since 2019. His father, a well-known volleyball player in India, introduced him to the game, and he has been hooked ever since.\n\n" +
            "He dreamed of being an attacker, but on his father’s advice, because of his height, he switched to libero, the player who leads the team and keeps teammates motivated. Building confidence in the new role was his biggest challenge, and his father and brothers backed him through the tough days. He has since represented Bihar four times.",
        achievements:
            "• Represented Bihar at the Khelo India Youth Games, where the top 8 teams in India compete.\n" +
            "• Represented Bihar at 3 Nationals.\n" +
            "• Represented Bihar 4 times in total.\n" +
            "• Represented his club, academy and district many times.",
        shortTermGoals:
            "To represent his university at the All India University Games and win a medal.",
        longTermGoals:
            "To build his athletic career, represent India, and help take the national team among the top volleyball teams.",
        beyondSport:
            "Saket’s biggest challenge was building the confidence to play libero when he had wanted to be an attacker. The support of his father and brothers carried him through his lowest days.\n\n" +
            "For him, being an athlete means being consistent, staying loyal to yourself, never skipping practice and pushing your limits every day: “It’s not only about securing medals, it’s about being better than yesterday.”"
    });
     // Athlete 04 — Yashwanth (add image: "file-name.jpg" when the photo is ready)
    Object.assign(athletes[5], {
        confirmed: true,
        name: "Yashwanth",
        image:"yashwanth-athlete.png",
        sport: "Body Building",
        city: "Hyderabad",
        state: "Telangana",
        story:
    "Peddakuruva Yashwanth Kumar, from Hyderabad, began his bodybuilding journey in 2024 after deciding to take control of his health. Having reached around 100–105 kg during the lockdown, his initial goal was simply to lose weight and get fit. But as he started training, he developed a passion for weightlifting, building muscle, and bodybuilding. What started as a weight-loss journey gradually turned into a passion and ambition.\n\n" +
    "His biggest challenge was maintaining consistency and discipline, especially when he had limited knowledge about fitness and training. Through patience, continuous learning, and dedication, he overcame these challenges. One of his most unforgettable moments was seeing his transformation from 100–105 kg to around 80 kg, realizing what he could achieve through hard work and determination.",

achievements:
    "• Transformed his body from approximately 100–105 kg to 80 kg through dedication, training, and consistency.\n" +
    "• Participated in university-level bodybuilding competitions, marking an important step in his competitive sporting journey.",

shortTermGoals:
    "To improve his physique, increase strength, maintain consistency in training and nutrition, expand his knowledge of bodybuilding, and prepare for his first bodybuilding competitions.",

longTermGoals:
    "To become a successful competitive bodybuilder and help other athletes achieve their fitness goals. He dreams of guiding and training others in fitness, nutrition, and bodybuilding, using his own experience to inspire people to transform their lives.",

beyondSport:
    "Yashwanth’s journey began with a personal struggle to improve his health, but it eventually became a lifestyle driven by discipline and ambition. His transformation taught him that meaningful progress takes patience, consistency, and dedication.\n\n" +
    "For him, being an athlete means more than building a strong physique. It means continuously learning, overcoming challenges, pushing beyond personal limits, and inspiring others through his journey. He believes being an athlete is a lifestyle, not just a sport."
    });
    // Athlete 05 — Aniketh (add image: "file-name.jpg" when the photo is ready)
    Object.assign(athletes[0], {
        confirmed: true,
        name: "Aniketh",
        image:"aniketh-athlete.jpeg",
        sport: "Badminton",
        city: "Hyderabad",
        state: "Telangana",
        story:
    "Aniketh Reddy Kura, from Hyderabad, has been playing badminton for 14 years. His journey began with casual games in his backyard with his cousins, where he developed a love for the sport. Encouraged by his brother to pursue badminton professionally, he decided to take the game seriously and follow his passion.\n\n" +
    "One of the biggest challenges in his journey was overcoming a series of five to six major injuries and undergoing surgery, which kept him away from badminton for six consecutive years. Getting back to the court was a difficult journey, but his love for the game and determination to return kept him going. In 2025, he secured a medal at the Telangana State Championship, marking his first tournament after the six-year break. Remarkably, it was held at the same venue where he had suffered his first injury in 2019. Returning to that very place and winning a medal made the moment especially meaningful, bringing his journey full circle.",

        achievements:
    "• Ranked India No. 7 in Under-19 Mixed Doubles.\n" +
    "• Reached the quarterfinals of the Junior National Championship.\n" +
    "• Won a bronze medal at the Senior Telangana State Championship.\n" +
    "• Won a bronze medal at the South Zone Championship.\n" +
    "• Represented at district, state, national, and international levels, participating in approximately nine international tournaments across South America, Europe, and Australia in 2026.",

       shortTermGoals:
    "To break into the world's top 200 in Men's Singles, improving from his current world ranking of approximately 450.",

        longTermGoals:
    "To represent India at the highest level and establish himself as a successful international badminton player.",

        beyondSport:
    "Aniketh's journey has taught him the importance of resilience, patience, and mental strength. After spending six years away from the sport due to injuries, returning to competitive badminton became one of the most defining parts of his life. His determination to get back on court reflects his deep love for the game.\n\n" +
    "Today, being an athlete has become a lifestyle for him. Gym workouts, regular practice sessions, maintaining gut and mental health, and following a proper sleep cycle are all part of his everyday routine. These habits have become so important that a day without them feels incomplete."
    });
    // Athlete 06 — Rakshith (add image: "file-name.jpg" when the photo is ready)
    Object.assign(athletes[2], {
        confirmed: true,
        name: "Rakshith",
        image:"rakshith-athlete.jpeg",imagePosition:"center 75%",
        sport: "Athletics",
        city: "Sirsi",
        state: "Karnataka",
        story:
    "Rakshith Ravindra, from Sirsi, Karnataka, has been pursuing athletics for the past seven years. His journey began when he accompanied his father on morning walks to the local stadium, where he would watch schoolchildren practising athletics. One day, he was invited to join them for a run, and that simple experience introduced him to the sport.\n\n" +
    "He initially started with sprinting and high jump, eventually reaching the state level in high jump. Later, his coach introduced him to the 400m, and he gradually discovered his passion for the 400m hurdles. However, injuries and surgery became some of the biggest challenges in his journey, forcing him to spend time away from the track and miss competitions. Despite these setbacks, he continues to work towards his comeback, learning to trust the rehabilitation process and take things one step at a time.\n\n" +
    "One of his most memorable moments was winning his first Senior National medal, a bronze at the Open National Championships. More than happiness, it brought him a sense of relief, making years of hard work, sacrifices, and perseverance feel worthwhile.",

       achievements:
    "• Won two medals at the Junior National Athletics Championships.\n" +
    "• Won a bronze medal at the Senior Open National Championships 2025 in the 400m hurdles.\n" +
    "• Represented Karnataka at junior and senior national-level athletics competitions.",

       shortTermGoals:
    "To work towards qualifying for the LA 2028 Olympics in the 400m hurdles and give his best while representing India on the international stage.",

       longTermGoals:
    "To represent India at the highest level of international athletics, win medals for the country, and make his parents and India proud.",

       beyondSport:
    "Rakshith's journey has been shaped by discipline, sacrifices, injuries, and the determination to keep moving forward. Being away from the track while watching competitions pass by was mentally challenging, but those experiences taught him patience, resilience, and the importance of trusting the recovery process.\n\n" +
    "For him, being an athlete means more than winning medals. It is about overcoming failures, making sacrifices, staying disciplined, and constantly proving himself. Above everything, it is a journey to make the little boy from Sirsi proud."
    });
    // Athlete 07 — Twisha (add image: "file-name.jpg" when the photo is ready)
    Object.assign(athletes[4], {
        confirmed: true,
        name: "Twisha",
        image:"twisha-athlete.jpeg",imagePosition:"center 65%",
        sport: "Taekwondo",
        city: "Surat",
        state: "Gujarat",
        story:
        "Twisha Kakadiya, from Surat, Gujarat, began her Taekwondo journey in 2012 when her father encouraged her to take up the sport during a school extracurricular activity. His intention was to teach her self-defence and help her develop confidence. Over the next few years, what started as an activity gradually became a passion, and she decided to pursue Taekwondo professionally.\n\n" +
        "After winning several national medals, she earned the opportunity to represent India internationally. Coming from a middle-class family, financial challenges made it difficult to continue competing, but her coach supported her by helping arrange sponsorships and funding. One of the biggest turning points in her journey was winning a bronze medal at the 10th Asian Junior Taekwondo Championship, becoming the first athlete from Gujarat to win an official international Taekwondo medal. That achievement made her realise her potential and motivated her to aim even higher.",

         achievements:
        "• Won bronze at the 10th Asian Junior Taekwondo Championship in 2019, becoming the first athlete from Gujarat to win an official international Taekwondo medal.\n" +
        "• Two-time National Games gold medalist (2023 and 2025) and eight-time National Champion.\n" +
        "• Represented India at the Baku 2023 World Taekwondo Championships, Wuxi 2025 World Taekwondo Championships, FISU 2025 Summer World University Games, Nairobi 2025 Under-21 World Taekwondo Championships, and 27th Asian Taekwondo Championships 2025.\n" +
        "• Currently ranked All India No. 1 and World No. 36.\n" +
        "• Representing India internationally since 2019 and a consistent member of the national team since 2021.",

        shortTermGoals:
        "To participate and finish on the podium at the 2027 World Championships, represent again in national games Games along with top podium finish, and successfully defend her national champion title.",

        longTermGoals:
        "To break India's Olympic barrier in Taekwondo by becoming the first Indian athlete to participate in the sport at the Olympics and win an Olympic medal, creating history for the country.",

       beyondSport:
        "Twisha believes being an athlete goes beyond winning medals. It is about inspiring the next generation, creating opportunities for young athletes, and showing them that meaningful achievements are possible through dedication and hard work. Representing India has given her a sense of pride that is completely different from competing at the school or district level.\n\n" +
        "She also wants to challenge the mindset that students must choose between sports and education. Through her journey, she hopes to encourage young athletes to pursue both academics and sports, proving that neither has to come at the expense of the other."
    });
    


    // ======================================
    // DESIGN AND STYLING
    // ======================================

    const styles = document.createElement("style");

    styles.textContent = `

        /* FOUNDING SECTION (Reference Stat Bento + Tilted Stacked Carousel) */

        .founding-showcase {
            max-width: 1440px;
            margin: 0 auto;
            background: var(--bg-canvas, #F4F5F7);
            color: var(--ink, #0B0D12);
            padding: 88px 4%;
            overflow: hidden;
        }

        .founding-bento {
            display: grid;
            grid-template-columns: 300px 1fr;
            gap: 20px;
            margin-bottom: 56px;
            align-items: stretch;
        }

        .founding-stat-card {
            background: var(--cobalt-gradient, linear-gradient(145deg, #0D52FF 0%, #002380 100%));
            color: #FFFFFF;
            border-radius: var(--radius-lg, 24px);
            padding: 28px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 220px;
            box-shadow: var(--shadow-cobalt, 0 18px 44px rgba(0, 68, 255, 0.25));
        }

        .founding-stat-eyebrow {
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.14em;
            color: rgba(255, 255, 255, 0.72);
            text-transform: uppercase;
        }

        .founding-stat-value {
            font-family: var(--font-heading);
            font-size: clamp(54px, 5vw, 72px);
            font-weight: 600;
            letter-spacing: -0.04em;
            line-height: 1;
            margin: 18px 0 10px;
        }

        .founding-stat-caption {
            font-size: 13px;
            line-height: 1.45;
            color: rgba(255, 255, 255, 0.85);
            margin: 0;
        }

        .founding-intro-card {
            background: var(--bg-surface, #FFFFFF);
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-lg, 24px);
            padding: 32px 36px;
            display: grid;
            grid-template-columns: 120px 1fr;
            gap: 28px;
            align-items: start;
            box-shadow: var(--shadow-sm);
        }

        .founding-intro-num {
            font-family: var(--font-heading);
            font-size: clamp(42px, 4vw, 56px);
            font-weight: 500;
            letter-spacing: -0.04em;
            color: var(--ink, #0B0D12);
            line-height: 1;
        }

        .founding-eyebrow {
            color: var(--ink-muted, #7A818E);
            font-family: var(--font-mono, monospace);
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.14em;
            margin: 0 0 12px;
        }

        .founding-header {
            display: grid;
            grid-template-columns: 1fr;
            gap: 14px;
            margin: 0;
        }

        .founding-title {
            font-size: clamp(28px, 3vw, 40px);
            font-weight: 600 !important;
            line-height: 1.12;
            letter-spacing: -0.035em;
            margin: 0;
            color: var(--ink, #0B0D12);
        }

        .founding-title span {
            color: var(--ink-muted, #7A818E);
        }

        .founding-description {
            font-size: 15px;
            line-height: 1.65;
            color: var(--ink-secondary, #4B5260);
            max-width: 620px;
        }

        .founding-description strong {
            display: block;
            color: var(--ink, #0B0D12);
            font-weight: 600;
            margin-bottom: 6px;
        }

        .founding-description p {
            margin: 4px 0 0;
        }

        /* STAGE + TILTED STACKED ATHLETE CAROUSEL */

        .founding-stage {
            position: relative;
            padding: 24px 0 12px;
        }

        .founding-stage-bg {
            text-align: center;
            font-family: var(--font-heading);
            font-size: clamp(42px, 7.5vw, 118px);
            font-weight: 600;
            letter-spacing: -0.045em;
            line-height: 0.96;
            color: var(--ink, #0B0D12);
            margin: 0 0 -48px;
            user-select: none;
            pointer-events: none;
        }

        .founding-stage-bg span {
            color: var(--ink-muted, #7A818E);
        }

        /* "Founding" — Playfair Display italic accent */
        .founding-stage-bg .founding-word {
            font-family: 'Playfair Display', Georgia, serif;
            font-style: italic;
            font-weight: 400;
            letter-spacing: -0.02em;
            font-size: 0.96em;
            line-height: 1;
            padding: 0 0.08em;
            margin: 0 0.02em;
            color: inherit;
        }

        .founding-carousel {
            position: relative;
            z-index: 2;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 28px;
        }

        .founding-track {
            width: 100%;
            max-width: 980px;
            display: grid;
            grid-template-columns: 0.85fr 1.1fr 0.85fr;
            gap: 18px;
            align-items: center;
            touch-action: pan-y;
        }

        .founding-card {
            position: relative;
            height: 360px;
            width: 100%;
            background: var(--bg-obsidian, #0B0D12);
            border: 1px solid rgba(255, 255, 255, 0.14);
            border-radius: var(--radius-xl, 26px);
            color: #FFFFFF;
            overflow: hidden;
            text-align: left;
            cursor: pointer;
            padding: 0;
            opacity: 0.68;
            box-shadow: var(--shadow-md);
            transition: transform 0.45s var(--ease-out), opacity 0.4s ease, box-shadow 0.4s ease, border-color 0.3s ease;
        }

        .founding-card:first-child:not(.active) {
            transform: rotate(-4deg) translateX(18px) scale(0.95);
        }

        .founding-card:last-child:not(.active) {
            transform: rotate(4deg) translateX(-18px) scale(0.95);
        }

        .founding-card.active {
            height: 450px;
            opacity: 1;
            z-index: 3;
            transform: rotate(-2deg);
            border-color: rgba(26, 92, 255, 0.55);
            box-shadow: 0 28px 60px rgba(0, 24, 92, 0.28);
        }

        /* Interactive sticker hover: hovered sticker pops up, others sink down */
        .founding-track:has(.founding-card:hover) .founding-card:not(:hover),
        .founding-track.is-hovering .founding-card:not(:hover) {
            transform: translateY(20px) scale(0.9) !important;
            opacity: 0.45 !important;
            z-index: 1 !important;
            filter: brightness(0.84);
            box-shadow: var(--shadow-sm) !important;
        }

        .founding-card:hover,
        .founding-card.active:hover {
            opacity: 1 !important;
            z-index: 6 !important;
            transform: rotate(0deg) translateY(-20px) scale(1.07) !important;
            border-color: rgba(26, 92, 255, 0.9) !important;
            box-shadow: 0 38px 84px rgba(0, 44, 160, 0.42) !important;
            filter: brightness(1.03);
        }

        .founding-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: contrast(1.06);
            transition: transform 0.6s var(--ease-out);
        }

        .founding-card:hover img {
            transform: scale(1.05);
        }

        .founding-card::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(
                180deg,
                rgba(0, 28, 110, 0.1) 0%,
                rgba(0, 14, 52, 0.45) 48%,
                rgba(8, 10, 16, 0.94) 100%
            );
            pointer-events: none;
        }

        .founding-placeholder {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            background: radial-gradient(circle at 70% 25%, #1255FF 0%, #002380 50%, #0B0D12 100%);
        }

        .founding-placeholder svg {
            width: 60%;
            max-width: 200px;
            opacity: 0.42;
        }

        .founding-number {
            position: absolute;
            top: 18px;
            left: 18px;
            z-index: 2;
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.14em;
            color: #FFFFFF;
            background: rgba(255, 255, 255, 0.16);
            backdrop-filter: blur(8px);
            padding: 5px 12px;
            border-radius: 999px;
        }

        .founding-card-content {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 24px;
            z-index: 2;
        }

        .founding-card-content h3 {
            color: #FFFFFF;
            font-size: clamp(20px, 2.2vw, 28px);
            font-weight: 700 !important;
            margin: 0 0 6px;
        }

        .founding-card-content p {
            color: rgba(255, 255, 255, 0.72);
            font-size: 12px;
            margin: 0 0 14px;
        }

        .founding-view-profile {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: #FFFFFF;
            background: rgba(255, 255, 255, 0.14);
            backdrop-filter: blur(8px);
            padding: 7px 14px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 700;
        }

        .founding-nav-row {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
        }

        .founding-arrow {
            flex-shrink: 0;
            background: #FFFFFF;
            border: 1px solid var(--border-subtle, #E2E5EB);
            color: var(--ink, #0B0D12);
            width: 48px;
            height: 48px;
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            box-shadow: var(--shadow-sm);
            transition: background 0.25s ease, color 0.25s ease, transform 0.25s var(--ease-out);
        }

        #founding-next {
            background: var(--bg-obsidian, #0B0D12);
            border-color: var(--bg-obsidian, #0B0D12);
            color: #FFFFFF;
        }

        .founding-arrow:hover {
            background: var(--cobalt, #0044FF);
            border-color: var(--cobalt, #0044FF);
            color: #FFFFFF;
            transform: scale(1.06);
        }

        .founding-controls {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 32px;
            padding: 20px 24px;
            background: #FFFFFF;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-md, 18px);
        }

        .founding-counter {
            font-family: var(--font-mono, monospace);
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 0.16em;
            color: var(--ink, #0B0D12);
        }

        .founding-pause {
            background: var(--bg-canvas, #F4F5F7);
            color: var(--ink, #0B0D12);
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: 999px;
            padding: 8px 18px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.08em;
            cursor: pointer;
            transition: background 0.2s ease, color 0.2s ease;
        }

        .founding-pause:hover {
            background: var(--bg-obsidian, #0B0D12);
            color: #FFFFFF;
        }

        .founding-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 24px;
            padding-top: 22px;
        }

        .founding-footer p {
            font-size: 13px;
            color: var(--ink-secondary, #4B5260);
            line-height: 1.6;
            margin: 0;
        }

        .founding-footer strong {
            color: var(--ink, #0B0D12);
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.1em;
        }

        /* ==================================
           ATHLETE PROFILE DIALOG
        ================================== */

        #athlete-profile {
            width: min(1040px, 94vw);
            max-width: 1040px;
            max-height: 92vh;
            max-height: 92dvh;
            padding: 0;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-xl, 28px);
            margin: auto;
            background: #FFFFFF;
            color: var(--ink, #0B0D12);
            overflow-y: auto;
            overscroll-behavior: contain;
            box-shadow: 0 32px 96px rgba(0, 18, 72, 0.28);
        }

        #athlete-profile[open] {
            animation: profileEnter 0.35s var(--ease-out) both;
        }

        #athlete-profile::backdrop {
            background: rgba(11, 13, 18, 0.72);
            backdrop-filter: blur(10px);
        }

        @keyframes profileEnter {
            from { opacity: 0; transform: translateY(20px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .premium-profile-bar {
            position: sticky;
            top: 0;
            z-index: 20;
            background: var(--bg-obsidian, #0B0D12);
            color: #FFFFFF;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 24px;
            gap: 15px;
        }

        .premium-profile-brand {
            font-size: 22px;
            font-weight: 800;
            font-style: italic;
            letter-spacing: -0.05em;
            color: #FFFFFF;
        }

        .premium-series {
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            letter-spacing: 0.14em;
            color: rgba(255, 255, 255, 0.65);
            margin-left: auto;
        }

        .premium-close {
            background: rgba(255, 255, 255, 0.1);
            color: #FFFFFF;
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            width: 36px;
            height: 36px;
            font-size: 20px;
            cursor: pointer;
            transition: background 0.2s ease;
        }

        .premium-close:hover {
            background: #FFFFFF;
            color: var(--ink, #0B0D12);
        }

        .premium-profile-hero {
            display: grid;
            grid-template-columns: 1fr 1fr;
            min-height: 340px;
        }

        .premium-portrait {
            position: relative;
            min-height: 340px;
            background: var(--cobalt-gradient, linear-gradient(135deg, #0D52FF, #001452));
            overflow: hidden;
        }

        .premium-portrait img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: 2;
        }

        .premium-portrait .founding-placeholder {
            background: transparent;
            z-index: 2;
        }

        .premium-portrait-number {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: clamp(130px, 22vw, 280px);
            font-weight: 800;
            font-style: italic;
            letter-spacing: -0.08em;
            line-height: 1;
            color: rgba(255, 255, 255, 0.12);
            z-index: 1;
        }

        .premium-portrait-label {
            position: absolute;
            top: 20px;
            left: 20px;
            z-index: 5;
            color: #FFFFFF;
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            letter-spacing: 0.14em;
        }

        .premium-portrait-caption {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 20px;
            background: linear-gradient(transparent, rgba(0, 12, 48, 0.9));
            z-index: 5;
            color: #FFFFFF;
            font-size: 11px;
            letter-spacing: 0.1em;
        }

        .premium-profile-intro {
            padding: 40px 36px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            min-width: 0;
            background: #FFFFFF;
        }

        .premium-profile-intro small {
            color: var(--cobalt, #0044FF);
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.14em;
        }

        #athlete-profile-name {
            font-size: clamp(32px, 4.5vw, 56px);
            font-weight: 700 !important;
            line-height: 1.02;
            letter-spacing: -0.04em;
            color: var(--ink, #0B0D12);
            margin: 18px 0 12px;
            overflow-wrap: anywhere;
        }

        .premium-athlete-location {
            color: var(--ink-secondary, #4B5260);
            font-size: 13px;
            line-height: 1.6;
            margin: 0 0 22px;
        }

        .premium-intro-line {
            height: 1px;
            background: var(--border-subtle, #E2E5EB);
            width: 100%;
            margin-bottom: 22px;
        }

        .premium-intro-statement {
            font-size: 17px;
            font-weight: 700;
            margin: 0 0 8px;
        }

        .premium-intro-description {
            font-size: 14px;
            line-height: 1.65;
            color: var(--ink-secondary, #4B5260);
            margin: 0;
        }

        .premium-status {
            align-self: flex-start;
            background: var(--cobalt-tint, rgba(0, 68, 255, 0.08));
            color: var(--cobalt, #0044FF);
            border-radius: 999px;
            padding: 8px 14px;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.08em;
            margin-top: 22px;
        }

        .premium-tabs {
            display: flex;
            gap: 8px;
            background: var(--bg-canvas, #F4F5F7);
            border-top: 1px solid var(--border-subtle, #E2E5EB);
            border-bottom: 1px solid var(--border-subtle, #E2E5EB);
            padding: 14px 5%;
            overflow-x: auto;
        }

        .premium-tab {
            white-space: nowrap;
            padding: 10px 20px;
            border: 1px solid transparent;
            border-radius: 999px;
            background: transparent;
            color: var(--ink-secondary, #4B5260);
            font-size: 12px;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.2s ease, color 0.2s ease;
        }

        .premium-tab:hover {
            color: var(--ink, #0B0D12);
            background: rgba(11, 13, 18, 0.05);
        }

        .premium-tab.active {
            background: var(--bg-obsidian, #0B0D12);
            color: #FFFFFF;
        }

        .premium-tab-content {
            padding: 36px 5%;
            min-height: 240px;
            background: #FFFFFF;
        }

        .premium-tab-content[hidden] {
            display: none !important;
        }

        .premium-tab-content:not([hidden]) {
            animation: tabEnter 0.3s var(--ease-out) both;
        }

        @keyframes tabEnter {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .premium-content-label {
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.14em;
            color: var(--cobalt, #0044FF);
            margin: 0 0 12px;
        }

        .premium-content-heading {
            font-size: clamp(24px, 3.5vw, 38px);
            font-weight: 600 !important;
            letter-spacing: -0.03em;
            line-height: 1.12;
            color: var(--ink, #0B0D12);
            margin: 0 0 18px;
        }

        .premium-multiline {
            white-space: pre-line;
            overflow-wrap: anywhere;
        }

        .premium-content-text {
            font-size: 15px;
            line-height: 1.78;
            color: var(--ink-secondary, #4B5260);
            margin: 0 0 22px;
            white-space: pre-line;
            overflow-wrap: anywhere;
        }

        .premium-info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            margin-top: 22px;
        }

        .premium-info-card {
            padding: 24px;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: var(--radius-md, 18px);
            background: var(--bg-canvas, #F4F5F7);
            min-width: 0;
        }

        .premium-info-card small {
            color: var(--ink-muted, #7A818E);
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            letter-spacing: 0.12em;
        }

        .premium-info-card h3 {
            font-size: 20px;
            font-weight: 700 !important;
            color: var(--ink, #0B0D12);
            margin: 10px 0;
        }

        .premium-info-card p {
            font-size: 14px;
            line-height: 1.65;
            color: var(--ink-secondary, #4B5260);
            white-space: pre-line;
            overflow-wrap: anywhere;
            margin: 0;
        }

        .premium-community {
            background: var(--cobalt-gradient, linear-gradient(135deg, #0D52FF, #001A66));
            color: #FFFFFF;
            padding: 36px 5%;
        }

        .premium-community small {
            font-family: var(--font-mono, monospace);
            font-size: 10px;
            letter-spacing: 0.14em;
            color: rgba(255, 255, 255, 0.72);
        }

        .premium-quote-mark {
            font-family: Georgia, serif;
            font-size: 72px;
            line-height: 0.8;
            color: rgba(255, 255, 255, 0.35);
            margin: 18px 0 0;
        }

        .premium-community h3 {
            font-size: clamp(22px, 3vw, 34px);
            font-weight: 600 !important;
            line-height: 1.15;
            color: #FFFFFF;
            margin: 0 0 16px;
        }

        .premium-community p {
            color: rgba(255, 255, 255, 0.85);
            font-size: 16px;
            line-height: 1.7;
            white-space: pre-line;
            overflow-wrap: anywhere;
            margin: 0;
        }

        .premium-quote-author {
            border-top: 1px solid rgba(255, 255, 255, 0.2);
            margin-top: 24px;
            padding-top: 16px;
            font-size: 11px;
            letter-spacing: 0.14em;
            color: #FFFFFF;
        }

        .premium-social {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: var(--bg-obsidian, #0B0D12);
            color: #FFFFFF;
            padding: 10px 18px;
            border-radius: 999px;
            margin-top: 18px;
            font-size: 12px;
            font-weight: 700;
        }

        .premium-profile-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 20px 5%;
            border-top: 1px solid var(--border-subtle, #E2E5EB);
            background: var(--bg-canvas, #F4F5F7);
        }

        .premium-profile-nav {
            background: #FFFFFF;
            border: 1px solid var(--border-subtle, #E2E5EB);
            border-radius: 999px;
            padding: 10px 18px;
            font-size: 11px;
            font-weight: 700;
            color: var(--ink, #0B0D12);
            cursor: pointer;
            transition: background 0.2s ease, color 0.2s ease;
        }

        .premium-profile-nav:hover {
            background: var(--bg-obsidian, #0B0D12);
            color: #FFFFFF;
        }

        .premium-profile-counter {
            font-family: var(--font-mono, monospace);
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.12em;
            color: var(--ink-muted, #7A818E);
            white-space: nowrap;
        }

        @media (max-width: 900px) {
            .founding-bento {
                grid-template-columns: 1fr;
            }

            .founding-intro-card {
                grid-template-columns: 1fr;
                gap: 14px;
            }
        }

        @media (max-width: 768px) {
            .founding-showcase {
                padding: 64px 5%;
            }

            .founding-stage-bg {
                margin-bottom: 12px;
                font-size: clamp(32px, 10vw, 48px);
            }

            .founding-track {
                grid-template-columns: 1fr;
            }

            .founding-card:not(.active) {
                display: none;
            }

            .founding-card.active {
                height: 400px;
                transform: none;
            }

            .founding-footer {
                flex-direction: column;
                align-items: flex-start;
                gap: 10px;
            }

            .premium-profile-hero {
                grid-template-columns: 1fr;
            }

            .premium-portrait {
                min-height: 260px;
            }

            .premium-info-grid {
                grid-template-columns: 1fr;
            }
        }

    `;

    document.head.appendChild(styles);


    // ======================================
    // INITIALISE WEBSITE SECTION
    // ======================================

    function initialiseFounding() {

        const section = document.getElementById("founding");

        if (!section) return;

        section.className = "founding-showcase";

        section.innerHTML = `

            <div class="founding-bento">

                <div class="founding-stat-card">
                    <span class="founding-stat-eyebrow">FOUNDING COHORT</span>
                    <div>
                        <div class="founding-stat-value" data-count-to="20">20</div>
                        <p class="founding-stat-caption">
                            Invitation-led athletes from across India shaping the movement
                        </p>
                    </div>
                </div>

                <div class="founding-intro-card">
                    <div class="founding-intro-num">#01</div>
                    <div>
                        <p class="founding-eyebrow">
                            02 / THE PEOPLE BEHIND THE MOVEMENT
                        </p>
                        <div class="founding-header">
                            <h2 class="founding-title">
                                Twenty Athletes, <span>One Shared Vision</span>
                            </h2>
                            <div class="founding-description">
                                <p>
                                    Different sports. Different backgrounds. Different journeys.
                                    Meet the athletes who will help shape the beginning of BACK’EM.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <div class="founding-stage">

                <div class="founding-stage-bg" aria-hidden="true">
                    The <em class="founding-word">Founding</em> <span>20.</span>
                </div>

                <div class="founding-carousel">

                    <div class="founding-track"
                         id="founding-track">
                    </div>

                    <div class="founding-nav-row">
                        <button type="button"
                                class="founding-arrow"
                                id="founding-prev"
                                aria-label="Previous athlete">
                            ‹
                        </button>

                        <button type="button"
                                class="founding-arrow"
                                id="founding-next"
                                aria-label="Next athlete">
                            ›
                        </button>
                    </div>

                </div>

            </div>

            <div class="founding-controls">

                <span class="founding-counter"
                      id="founding-counter">
                    01 / 20
                </span>

                <button type="button"
                        class="founding-pause"
                        id="founding-pause">
                    PAUSE
                </button>

            </div>

            <div class="founding-footer">

                <strong>
                    THE BEGINNING OF SOMETHING BIGGER.
                </strong>

                <p>
                    An invitation-led initiative.
                    Athlete profiles will be revealed
                    as participation is confirmed.
                </p>

            </div>

            <dialog id="athlete-profile"
                    aria-labelledby="athlete-profile-name">
            </dialog>

        `;


        // ==================================
        // CAROUSEL VARIABLES
        // ==================================

        let current = 0;

        let profileIndex = 0;

        let previousFocus = null;

        let paused = matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const track = document.getElementById(
            "founding-track"
        );

        const counter = document.getElementById(
            "founding-counter"
        );

        const pauseButton = document.getElementById(
            "founding-pause"
        );

        const profile = document.getElementById(
            "athlete-profile"
        );


        // ==================================
        // HELPER FUNCTIONS
        // ==================================

        function safe(value) {

            const element = document.createElement("div");

            element.textContent = value || "";

            return element.innerHTML
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#39;");

        }

        function number(value) {

            return String(value).padStart(2, "0");

        }

        function wrap(index) {

            return (
                index + athletes.length
            ) % athletes.length;

        }

        function athleteName(athlete) {

            return athlete.confirmed && athlete.name
                ? athlete.name
                : "ATHLETE " + number(athlete.id);

        }

        function field(athlete, value, placeholder) {

            if (!athlete.confirmed) {

                return safe(placeholder);

            }

            return safe(
                value || "Details coming soon."
            );

        }


        // ==================================
        // ATHLETE PORTRAIT
        // ==================================

        function placeholder() {

            return `

                <div class="founding-placeholder">

                    <svg viewBox="0 0 100 130"
                         aria-hidden="true">

                        <circle cx="50"
                                cy="35"
                                r="23"
                                fill="#999"/>

                        <path d="M5 130 Q5 65 50 65
                                 Q95 65 95 130"
                              fill="#999"/>

                    </svg>

                </div>

            `;

        }

        function portrait(athlete) {

            if (athlete.confirmed && athlete.image) {

                try {

                    const url = new URL(
                        athlete.image,
                        document.baseURI
                    );

                    if (
                        ["http:", "https:", "file:"]
                            .includes(url.protocol)
                    ) {

                        return `

                            <img src="${safe(url.href)}"
                            alt="${safe(athleteName(athlete))}"
                            style="object-position: ${safe(athlete.imagePosition || "center")};">

                        `;

                    }

                } catch (error) {

                    return placeholder();

                }

            }

            return placeholder();

        }


        // ==================================
        // RENDER CAROUSEL
        // ==================================

        function renderCarousel() {

            track.innerHTML = "";

            [-1, 0, 1].forEach(offset => {

                const index = wrap(current + offset);

                const athlete = athletes[index];

                const card = document.createElement(
                    "button"
                );

                card.type = "button";

                card.className =

                    "founding-card" +

                    (offset === 0 ? " active" : "");

                card.innerHTML = `

                    ${portrait(athlete)}

                    <span class="founding-number">

                        FOUNDING / ${number(athlete.id)}

                    </span>

                    <div class="founding-card-content">

                        <h3>
                            ${safe(athleteName(athlete))}
                        </h3>

                        <p>

                            ${athlete.confirmed && athlete.sport

                                ? safe(athlete.sport)

                                : "PROFILE AWAITING REVEAL"}

                        </p>

                        <span class="founding-view-profile">

                            VIEW PROFILE ↗

                        </span>

                    </div>

                `;

                card.addEventListener("mouseenter", () => {

                    track.classList.add("is-hovering");

                });

                card.addEventListener("mouseleave", () => {

                    track.classList.remove("is-hovering");

                });

                card.addEventListener("click", () => {

                    openProfile(index);

                });

                track.appendChild(card);

            });

            counter.textContent =

                number(current + 1) +

                " / " +

                athletes.length;

        }

        function move(direction) {

            current = wrap(current + direction);

            renderCarousel();

        }


        // ==================================
        // INSTAGRAM LINK
        // ==================================

        function socialLink(athlete) {

            if (!athlete.confirmed || !athlete.instagram) {

                return "";

            }

            try {

                const url = new URL(athlete.instagram);

                if (

                    url.protocol === "https:" &&

                    ["instagram.com", "www.instagram.com"]
                        .includes(url.hostname)

                ) {

                    return `

                        <a class="premium-social"
                           href="${safe(url.href)}"
                           target="_blank"
                           rel="noopener noreferrer">

                            CONNECT ON INSTAGRAM ↗

                        </a>

                    `;

                }

            } catch (error) {

                return "";

            }

            return "";

        }


        // ==================================
        // PREMIUM PROFILE POP-UP
        // ==================================

        function renderProfile(index) {

            profileIndex = wrap(index);

            const athlete = athletes[profileIndex];

            const id = number(athlete.id);

            const name = safe(athleteName(athlete));

            const location = athlete.confirmed

                ? safe(
                    [
                        athlete.sport,
                        athlete.city,
                        athlete.state
                    ].filter(Boolean).join(" / ")
                )

                : "SPORT / CITY / INDIA — AWAITING REVEAL";

            const hasQuote =

                athlete.confirmed &&

                athlete.communityWords.trim().length > 0;


            profile.innerHTML = `

                <!-- BRANDED HEADER -->

                <div class="premium-profile-bar">

                    <span class="premium-profile-brand">
                        BACK’EM
                    </span>

                    <span class="premium-series">

                        THE FOUNDING SERIES / ${id}

                    </span>

                    <button type="button"
                            class="premium-close"
                            id="premium-close"
                            aria-label="Close athlete profile">

                        ×

                    </button>

                </div>


                <!-- EDITORIAL HERO -->

                <div class="premium-profile-hero">

                    <div class="premium-portrait">

                        <span class="premium-portrait-number">

                            ${id}

                        </span>

                        ${portrait(athlete)}

                        <span class="premium-portrait-label">

                            THE ORIGINALS.

                        </span>

                        <div class="premium-portrait-caption">

                            FOUNDING ATHLETE / ${id}

                        </div>

                    </div>


                    <div class="premium-profile-intro">

                        <small>

                            01 — 20 / THE FOUNDING SERIES

                        </small>

                        <h2 id="athlete-profile-name">

                            ${name}.

                        </h2>

                        <p class="premium-athlete-location">

                            ${location}

                        </p>

                        <div class="premium-intro-line"></div>

                        <p class="premium-intro-statement">

                            MORE THAN AN ATHLETE.

                        </p>

                        <p class="premium-intro-description">

                            Every athlete has a story
                            worth telling.

                        </p>

                        <span class="premium-status">

                            ${athlete.confirmed

                                ? "BACK’EM FOUNDING MEMBER"

                                : "PROFILE AWAITING REVEAL"}

                        </span>

                    </div>

                </div>


                <!-- INTERACTIVE TABS -->

                <div class="premium-tabs"
                     role="tablist"
                     aria-label="Athlete profile sections">

                    <button type="button"
                            class="premium-tab active"
                            id="tab-journey"
                            data-tab="journey"
                            role="tab"
                            aria-controls="panel-journey"
                            aria-selected="true"
                            tabindex="0">

                        THE JOURNEY

                    </button>

                    <button type="button"
                            class="premium-tab"
                            id="tab-achievements"
                            data-tab="achievements"
                            role="tab"
                            aria-controls="panel-achievements"
                            aria-selected="false"
                            tabindex="-1">

                        ACHIEVEMENTS

                    </button>

                    <button type="button"
                            class="premium-tab"
                            id="tab-goals"
                            data-tab="goals"
                            role="tab"
                            aria-controls="panel-goals"
                            aria-selected="false"
                            tabindex="-1">

                        GOALS

                    </button>

                    <button type="button"
                            class="premium-tab"
                            id="tab-community"
                            data-tab="community"
                            role="tab"
                            aria-controls="panel-community"
                            aria-selected="false"
                            tabindex="-1">

                        COMMUNITY

                    </button>

                </div>


                <!-- TAB 01 : JOURNEY -->

                <div class="premium-tab-content"
                     id="panel-journey"
                     role="tabpanel"
                     aria-labelledby="tab-journey"
                     tabindex="0">

                    <p class="premium-content-label">

                        01 / THE STORY BEHIND THE ATHLETE

                    </p>

                    <h3 class="premium-content-heading">

                        BEYOND THE PERFORMANCE.

                    </h3>

                    <p class="premium-content-text">${field(
                        athlete,
                        athlete.story,
                        "The journey, challenges and defining moments of this athlete will be revealed once their participation is confirmed."
                    )}</p>

                    <div class="premium-info-grid">

                        <div class="premium-info-card">

                            <small>

                                THE PERSON BEHIND THE SPORT

                            </small>

                            <h3>BEYOND SPORT.</h3>

                            <p class="premium-multiline">${field(
                                athlete,
                                athlete.beyondSport,
                                "Discover the person beyond the performance."
                            )}</p>

                        </div>

                        <div class="premium-info-card">

                            <small>

                                THE ROAD AHEAD

                            </small>

                            <h3>AMBITIONS.</h3>

                            <p class="premium-multiline">${field(
                                athlete,
                                athlete.longTermGoals,
                                "Personal ambitions will be revealed here."
                            )}</p>

                        </div>

                    </div>

                    ${socialLink(athlete)}

                </div>


                <!-- TAB 02 : ACHIEVEMENTS -->

                <div class="premium-tab-content"
                     id="panel-achievements"
                     role="tabpanel"
                     aria-labelledby="tab-achievements"
                     tabindex="0"
                     hidden>

                    <p class="premium-content-label">

                        02 / THE DEFINING MOMENTS

                    </p>

                    <h3 class="premium-content-heading">

                        EVERY MILESTONE MATTERS.

                    </h3>

                    <div class="premium-info-card">

                        <small>

                            SPORTING MILESTONES

                        </small>

                        <h3>MY ACHIEVEMENTS.</h3>

                        <p class="premium-multiline">${field(
                            athlete,
                            athlete.achievements,
                            "Sporting achievements, personal bests and meaningful milestones will be shared here."
                        )}</p>

                    </div>

                </div>


                <!-- TAB 03 : GOALS -->

                <div class="premium-tab-content"
                     id="panel-goals"
                     role="tabpanel"
                     aria-labelledby="tab-goals"
                     tabindex="0"
                     hidden>

                    <p class="premium-content-label">

                        03 / THE ROAD AHEAD

                    </p>

                    <h3 class="premium-content-heading">

                        ALWAYS MOVING FORWARD.

                    </h3>

                    <div class="premium-info-grid">

                        <div class="premium-info-card">

                            <small>

                                01 / THE NEXT STEP

                            </small>

                            <h3>SHORT-TERM GOALS.</h3>

                            <p class="premium-multiline">${field(
                                athlete,
                                athlete.shortTermGoals,
                                "Upcoming targets and immediate sporting ambitions."
                            )}</p>

                        </div>

                        <div class="premium-info-card">

                            <small>

                                02 / THE BIGGER PICTURE

                            </small>

                            <h3>LONG-TERM GOALS.</h3>

                            <p class="premium-multiline">${field(
                                athlete,
                                athlete.longTermGoals,
                                "Long-term dreams and future sporting aspirations."
                            )}</p>

                        </div>

                    </div>

                </div>


                <!-- TAB 04 : COMMUNITY -->

                <div class="premium-tab-content"
                     id="panel-community"
                     role="tabpanel"
                     aria-labelledby="tab-community"
                     tabindex="0"
                     hidden>

                    <p class="premium-content-label">

                        04 / TOGETHER WE GROW

                    </p>

                    <h3 class="premium-content-heading">

                        MORE THAN A COMMUNITY.

                    </h3>

                    <p class="premium-content-text">

                        BACK’EM is built around athletes,
                        their experiences and their voices.

                        Every journey brings a different
                        perspective to the movement.

                    </p>

                    <div class="premium-info-card">

                        <small>

                            ATHLETES FIRST. ALWAYS.

                        </small>

                        <h3>BUILT TOGETHER.</h3>

                        <p>

                            Different sports. Different journeys.
                            A shared sense of belonging.

                        </p>

                    </div>

                </div>


                <!-- ATHLETE COMMUNITY WORDS -->

                <div class="premium-community">

                    <small>

                        IN THEIR OWN WORDS / COMMUNITY

                    </small>

                    ${hasQuote

                        ? '<div class="premium-quote-mark">“</div>'

                        : '<div style="height:25px"></div>'}

                    <h3>

                        WHAT COMMUNITY MEANS TO ME.

                    </h3>

                    <p>${hasQuote

                        ? safe(athlete.communityWords)

                        : "The athlete's own words will appear here after their interview and approval."}</p>

                    <div class="premium-quote-author">

                        ${hasQuote

                            ? "— " + name

                            : "FOUNDING PROFILE / " + id}

                    </div>

                </div>


                <!-- PROFILE NAVIGATION -->

                <div class="premium-profile-footer">

                    <button type="button"
                            class="premium-profile-nav"
                            id="profile-prev">

                        ← PREVIOUS ATHLETE

                    </button>

                    <span class="premium-profile-counter">

                        ${id} / ${athletes.length}

                    </span>

                    <button type="button"
                            class="premium-profile-nav"
                            id="profile-next">

                        NEXT ATHLETE →

                    </button>

                </div>

            `;


            // CLOSE BUTTON

            profile.querySelector(
                "#premium-close"
            ).addEventListener("click", () => {

                profile.close();

            });


            // PROFILE TABS

            const tabs = Array.from(
                profile.querySelectorAll(".premium-tab")
            );

            function selectTab(selected, focusTab = false) {

                tabs.forEach(tab => {

                    const active = tab === selected;

                    tab.classList.toggle(
                        "active",
                        active
                    );

                    tab.setAttribute(
                        "aria-selected",
                        String(active)
                    );

                    tab.tabIndex = active ? 0 : -1;

                    const panel = profile.querySelector(
                        "#panel-" + tab.dataset.tab
                    );

                    panel.hidden = !active;

                });

                if (focusTab) {

                    selected.focus();

                }

            }

            tabs.forEach((tab, tabIndex) => {

                tab.addEventListener("click", () => {

                    selectTab(tab);

                });

                tab.addEventListener("keydown", event => {

                    let next = tabIndex;

                    if (event.key === "ArrowRight") {

                        next = (tabIndex + 1) % tabs.length;

                    } else if (event.key === "ArrowLeft") {

                        next = (
                            tabIndex - 1 + tabs.length
                        ) % tabs.length;

                    } else if (event.key === "Home") {

                        next = 0;

                    } else if (event.key === "End") {

                        next = tabs.length - 1;

                    } else {

                        return;

                    }

                    event.preventDefault();

                    selectTab(tabs[next], true);

                });

            });


            // PREVIOUS ATHLETE

            profile.querySelector(
                "#profile-prev"
            ).addEventListener("click", () => {

                renderProfile(profileIndex - 1);

                profile.querySelector(
                    "#premium-close"
                ).focus({ preventScroll: true });

                profile.scrollTop = 0;

            });


            // NEXT ATHLETE

            profile.querySelector(
                "#profile-next"
            ).addEventListener("click", () => {

                renderProfile(profileIndex + 1);

                profile.querySelector(
                    "#premium-close"
                ).focus({ preventScroll: true });

                profile.scrollTop = 0;

            });

        }


        // ==================================
        // OPEN PROFILE
        // ==================================

        function openProfile(index) {

            previousFocus = document.activeElement;

            renderProfile(index);

            if (!profile.open) {

                profile.showModal();

            }

            profile.scrollTop = 0;

        }


        // ==================================
        // CAROUSEL NAVIGATION
        // ==================================

        document.getElementById(
            "founding-prev"
        ).addEventListener("click", () => {

            move(-1);

        });

        document.getElementById(
            "founding-next"
        ).addEventListener("click", () => {

            move(1);

        });


        // PAUSE AND PLAY

        function updatePause() {

            pauseButton.textContent = paused

                ? "PLAY"

                : "Ⅱ PAUSE";

            pauseButton.setAttribute(

                "aria-label",

                paused

                    ? "Play athlete carousel"

                    : "Pause athlete carousel"

            );

        }

        pauseButton.addEventListener("click", () => {

            paused = !paused;

            updatePause();

        });


        // AUTOMATIC ROTATION

        setInterval(() => {

            if (

                !paused &&

                !profile.open &&

                !section.matches(":hover") &&

                !section.contains(document.activeElement) &&

                !document.hidden

            ) {

                move(1);

            }

        }, 5000);


        // MOBILE SWIPE

        let touchStartX = 0;

        let touchStartY = 0;

        let lastSwipe = 0;

        track.addEventListener("touchstart", event => {

            touchStartX = event.changedTouches[0].screenX;

            touchStartY = event.changedTouches[0].screenY;

        }, { passive: true });

        track.addEventListener("touchend", event => {

            const x = touchStartX -

                event.changedTouches[0].screenX;

            const y = touchStartY -

                event.changedTouches[0].screenY;

            if (

                Math.abs(x) > 50 &&

                Math.abs(x) > Math.abs(y)

            ) {

                lastSwipe = Date.now();

                move(x > 0 ? 1 : -1);

            }

        }, { passive: true });

        track.addEventListener("click", event => {

            if (Date.now() - lastSwipe < 350) {

                event.preventDefault();

                event.stopPropagation();

            }

        }, true);


        // KEYBOARD CAROUSEL NAVIGATION

        track.addEventListener("keydown", event => {

            if (event.key === "ArrowRight") {

                event.preventDefault();

                move(1);

                track.querySelector(".active").focus();

            }

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                move(-1);

                track.querySelector(".active").focus();

            }

        });


        // CLOSE BY CLICKING OUTSIDE

        profile.addEventListener("click", event => {

            if (event.target !== profile) return;

            const rect = profile.getBoundingClientRect();

            if (

                event.clientX < rect.left ||

                event.clientX > rect.right ||

                event.clientY < rect.top ||

                event.clientY > rect.bottom

            ) {

                profile.close();

            }

        });


        // RESTORE FOCUS AFTER CLOSING

        profile.addEventListener("close", () => {

            if (

                previousFocus &&

                previousFocus.isConnected

            ) {

                previousFocus.focus({
                    preventScroll: true
                });

            }

        });


        // START CAROUSEL

        renderCarousel();

        updatePause();

    }


    // INITIALISE WHEN PAGE IS READY

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseFounding
        );

    } else {

        initialiseFounding();

    }

})();
