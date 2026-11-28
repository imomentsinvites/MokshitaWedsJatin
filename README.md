# Mokshita & Jatin — Wedding Invitation

A mobile-first wedding invitation website built with React and Vite.

## Events
1. Satsang — 21 January 2027
2. Engagement — 22 January 2027
3. Sangeet — 23 January 2027
4. Haldi — 24 January 2027
5. Wedding — 24 January 2027

## Updating couple assets
Replace the following files in `public/assets` to update the invitation media without changing the React components:

- `opening.mp4` — opening video
- `opening-poster.jpg` — poster shown before the video starts
- `events/satsang.jpg`
- `events/engagement.jpg`
- `events/sangeet.jpg`
- `events/haldi.jpg`
- `events/wedding.jpg`

Keep the filenames the same, or update the corresponding `events` entries in `src/constants/weddingData.js`. Event text is embedded in the supplied images, so the site does not add event captions or overlays.

## Family, venue and RSVP details
The family slide displays Mokshita and Jatin without surnames, and lists the parents as Mr. Nishan Chhabra, Mrs. Reema Chhabra, Mr. Mahinder Kapoor and Mrs. Suman Kapoor.
Venue details are transcribed from the event JPGs and maintained in `src/constants/weddingData.js`. The wedding venue is marked as to be announced. RSVP displays Yuvraj Chhabra without a phone number or WhatsApp action.

## Local development
```bash
npm ci
npm run dev
```

## Production build
```bash
npm run build
```

GitHub Pages deployment is configured in `.github/workflows/deploy.yml`.


Recent refinements: family section uses the formal invitation wording supplied for Mokshita and Jatin; venue details are grouped by location to avoid repeating the Chhabra Residence address. Events listed at the residence: Mata Ki Chowki, Mehendi, Sangeet and Haldi. Engagement is at S.Courtyard. The wedding venue is to be announced. The venue section includes the animated pearl detail from the original stylesheet.
