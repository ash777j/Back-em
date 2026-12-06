// BACK'EM — applies the serif-italic accent to every "athlete" / "athletes"
// on the page, including text injected later by other scripts.
(() => {
    const WORD = /\bathletes?\b/gi;
    const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "TITLE", "NOSCRIPT", "SVG", "CODE"]);

    function shouldSkip(node) {
        for (let el = node.parentElement; el; el = el.parentElement) {
            if (SKIP.has(el.tagName.toUpperCase())) return true;
            if (el.classList.contains("athlete-word")) return true;
            if (el.matches(".hero-tagline em")) return true;   // already styled
        }
        return false;
    }

    function process(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: n => (WORD.test(n.nodeValue) && !shouldSkip(n))
                ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
        });
        WORD.lastIndex = 0;
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);

        nodes.forEach(node => {
            const frag = document.createDocumentFragment();
            const text = node.nodeValue;
            let last = 0, m;
            WORD.lastIndex = 0;
            while ((m = WORD.exec(text))) {
                if (m.index > last) frag.append(text.slice(last, m.index));
                const span = document.createElement("span");
                span.className = "athlete-word";
                span.textContent = m[0];
                frag.append(span);
                last = m.index + m[0].length;
            }
            if (last < text.length) frag.append(text.slice(last));
            node.replaceWith(frag);
        });
        WORD.lastIndex = 0;
    }

    let queued = false;
    const observer = new MutationObserver(() => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            observer.disconnect();
            process(document.body);
            observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        });
    });

    function init() {
        process(document.body);
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
