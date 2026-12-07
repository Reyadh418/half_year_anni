# Six Months of Us — Anniversary Gift Webpage

A warm, romantic, animated static webpage built with pure HTML, CSS, and JavaScript—no build step or dependencies required.

## What's Inside
- **Hero & Ambient Petals** with a pause/play motion toggle
- **Interactive Wax-Sealed Love Letter** that opens and reveals your note
- **Live "Time Since We Began" Counter** ticking in real time
- **Memory Timeline** with scroll-driven reveal animations
- **Polaroid Photo Wall** with an accessible lightbox modal
- **"Reasons I Adore You" Card Deck** with next, previous, keyboard arrow, and shuffle controls

## How to Personalize It

Open [`script.js`](script.js) and edit the `GIFT_CONFIG` object at the very top of the file:

1. **Names & Date**: Update `partnerName`, `yourName`, `startDate` (`"YYYY-MM-DDTHH:mm:ss"`), and `letterDate`.
2. **Love Letter**: Edit `letterParagraphs` with your own message.
3. **Timeline**: Add, remove, or edit milestones in `timeline`.
4. **Photos**: Create an `assets/` folder next to `index.html`, drop your photos inside, and set `image: "assets/your-photo.jpg"` in `photos`.
5. **Reasons**: Customize the cards in `reasons`.

## Previewing Locally

Just open `index.html` in any modern browser, or run a quick local static server:

```sh
npx serve .
```
