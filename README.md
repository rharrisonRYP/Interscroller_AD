# Taluvia Interscroller (MedPage Today)

Scroll-reveal / interscroller ad prototype for MedPage Today, with a Taluvia face unit and Still DWU modal.

Overlay chrome matches **qa5 mid-shell** (MPT-36235): white 32px AD strip, unit flush under it, Escape closes.

## GitHub Pages

Base: https://rharrisonryp.github.io/Interscroller_AD/

| Demo | URL |
|------|-----|
| **Main** — QA5 MedPage article + Taluvia | […/interscroller_ad_reveal_mpt_parallax_talluvia_mpt.html](https://rharrisonryp.github.io/Interscroller_AD/interscroller_ad_reveal_mpt_parallax_talluvia_mpt.html) |
| Standalone lorem + Taluvia | […/interscroller_ad_reveal_mpt_parallax_talluvia.html](https://rharrisonryp.github.io/Interscroller_AD/interscroller_ad_reveal_mpt_parallax_talluvia.html) |

## Local

```bash
python3 -m http.server 8765
# then open:
# http://127.0.0.1:8765/interscroller_ad_reveal_mpt_parallax_talluvia_mpt.html
```

Modal DWU assets live in `taluvia-dwu/`. Creative assets are under `img/taluvia/`.

## Note

Fictional brand / demo creative for layout and interaction review — not a live campaign.
