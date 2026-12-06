# Summary: Unified "athlete" font across website

## Changes made to `index.html`

All visible text occurrences of "athlete(s)" now use `<em>` tags to apply the serif font (Instrument Serif):

1. **Hero tagline** (line 125): `real <em>athletes</em>` — already existed, kept as-is
2. **Founding 20 section** (line 322): `Twenty <em>athletes</em> from across India.`
3. **Founding 20 section** (line 330): `<em>athletes</em> to help shape a community`
4. **Manifesto** (line 244): `we believe in the <em>athlete</em> behind every early morning, setback, and small victory.`
5. **Manifesto** (line 263): `what makes you an <em>athlete</em>. We are here to stand behind the <em>athlete</em> in you.`
6. **Unseen Athlete section** (line 373): `We want to celebrate <em>athletes</em> who show up,`
7. **Unseen Athlete section** (line 380): `Our first <em>athlete</em> stories will appear here`
8. **Join section** (line 404): `You don't need to be a founding <em>athlete</em>`
9. **Journal section** (line 774): `We believe every <em>athlete</em> deserves`
10. **Gallery section** (lines 809, 832, 839): `20 <em>athletes</em>. One shared vision.` and `to bring together twenty <em>athletes</em>`
11. **Community section** (line 944): `Help us understand the <em>athlete</em>`
12. **Registration form** (line 995): `as an <em>athlete</em>? (optional)`
13. **Community nav** (line 1058): `Voices of <em>athletes</em>`
14. **Community section** (line 1071): `Follow <em>athlete</em> stories`
15. **Footer** (lines 1089, 1091): `For the <em>athlete</em> in you.` / `Every <em>athlete</em>. Every journey.`

## Changes made to `typography.css`

Added a global rule at line 100-104 to ensure ALL `<em>` elements use the serif font:

```css
/* SERIF FONT FOR EMPHASIS */
em {
    font-family: var(--font-serif) !important;
    font-style: italic !important;
}

/* BODY CONTENT */
```

This ensures consistent rendering regardless of where `<em>` appears in the document.

## Result

Every visible occurrence of "athlete" or "athletes" on the website now uses the **Instrument Serif** serif font, matching the styling used for "real athletes" in the hero tagline on the home page.