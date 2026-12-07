// Hero wordmark -> header logo.
// While scrolling through the blue section the big white BACK'EM glides up and
// shrinks, cross-fading into the black header logo, and settles exactly on it.
// Scroll-linked (scrubbed) and smoothed, so it feels fluid in both directions.
(() => {
    const header = document.querySelector('header');
    const logo = header && header.querySelector('.new-nav .logo');
    const hero = document.getElementById('home');
    const heroWord = hero && hero.querySelector('h1');
    if (!logo || !hero || !heroWord) {
        document.documentElement.classList.remove('js-logo-fly'); // fallback: show normal logo
        return;
    }

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const label = heroWord.textContent.trim();

    // Flying clone (fixed, above the header). Two layers cross-fade:
    // A = hero style (white, light), B = header-logo style (black, bold).
    const fly = document.createElement('div');
    fly.className = 'fly-logo';
    fly.setAttribute('aria-hidden', 'true');
    fly.innerHTML = '<div class="fly-enter"><span class="fly-a"></span><span class="fly-b"></span></div>';
    const layerA = fly.querySelector('.fly-a');
    const layerB = fly.querySelector('.fly-b');
    layerA.textContent = label;
    layerB.textContent = label;
    if (reduce) fly.firstElementChild.style.animation = 'none';
    document.body.append(fly);
    document.documentElement.classList.add('js-logo-fly');

    let m = null;          // measurements
    let target = 0, shown = 0, raf = 0;

    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function copyFont(el, from) {
        const cs = getComputedStyle(from);
        el.style.fontFamily = cs.fontFamily;
        el.style.fontSize = cs.fontSize;
        el.style.fontWeight = cs.fontWeight;
        el.style.letterSpacing = cs.letterSpacing;
        el.style.lineHeight = cs.lineHeight;
        el.style.textTransform = cs.textTransform;
    }

    function measure() {
        copyFont(layerA, heroWord);
        copyFont(layerB, logo);
        layerB.style.fontStyle = 'normal';
        const hRect = hero.getBoundingClientRect();
        const lRect = logo.getBoundingClientRect();
        const headRect = header.getBoundingClientRect();
        const wA = layerA.offsetWidth, wB = layerB.offsetWidth;
        const logoW = lRect.width || wB;
        const startCy = hRect.top + scrollY + hRect.height / 2;       // document coords
        const endCy = (lRect.top - headRect.top) + lRect.height / 2;  // header stuck at top:0
        m = {
            startCx: hRect.left + hRect.width / 2,
            endCx: lRect.left + lRect.width / 2,
            startCy, endCy,
            wA, wB,
            // text width of the real logo (anchor may include padding)
            endW: wB,
            range: Math.max(1, startCy - endCy)
        };
    }

    function readTarget() {
        if (!m) return;
        target = clamp(scrollY / m.range);
    }

    function render() {
        raf = 0;
        if (!m) return;
        shown = reduce ? target : lerp(shown, target, 0.14);
        if (Math.abs(shown - target) < 0.0005) shown = target;

        const e = ease(shown);
        const viewY = lerp(m.startCy - scrollY, m.endCy, e);
        const x = lerp(m.startCx, m.endCx, e);
        const w = lerp(m.wA, m.endW, e);
        const sA = w / m.wA, sB = w / m.wB;

        fly.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + viewY.toFixed(2) + 'px,0) translate(-50%,-50%)';
        layerA.style.transform = 'scale(' + sA.toFixed(4) + ')';
        layerB.style.transform = 'scale(' + sB.toFixed(4) + ')';
        layerA.style.opacity = (1 - clamp((shown - 0.55) / 0.35)).toFixed(3);
        layerB.style.opacity = clamp((shown - 0.45) / 0.4).toFixed(3);

        header.classList.toggle('logo-in', shown >= 0.999);
        if (shown !== target) raf = requestAnimationFrame(render);
    }

    function request() {
        readTarget();
        if (!raf) raf = requestAnimationFrame(render);
    }

    function init() {
        measure();
        readTarget();
        shown = target;
        render();
    }

    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', () => { measure(); request(); });
    init();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); request(); });
    addEventListener('load', () => { measure(); request(); });
})();

const numbers = document.querySelector('.numbers');
for(let i=1;i<=20;i++){const tile=document.createElement('span');tile.textContent=String(i).padStart(2,'0');numbers.append(tile);}
document.querySelector('#registration').addEventListener('submit',event=>{event.preventDefault();document.querySelector('#status').textContent='This is a preview. Your information has not been sent or saved. Community registration will open when the live form is connected.';});

document.querySelectorAll('[data-rail]').forEach(button=>button.addEventListener('click',()=>{const rail=document.getElementById(button.dataset.rail);rail.scrollBy({left:Number(button.dataset.dir)*(rail.firstElementChild.offsetWidth+12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}));
document.querySelectorAll('[data-story]').forEach(button=>button.addEventListener('click',()=>document.getElementById(button.dataset.story).showModal()));document.querySelectorAll('.close-story').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
