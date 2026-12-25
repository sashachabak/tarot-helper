# Tarot Helper

A Russian tarot cheat sheet for a live streamer's iPad. All 78 cards are on one screen without scrolling. One tap opens a card (love, money, work, timing), and one tap on the home button goes back.

Plain HTML, CSS and JavaScript with no build step or dependencies. After the first visit it works offline.

- **Edit meanings:** `cards.js`, one line per card.
- **Run locally:** `python3 -m http.server`, then open http://localhost:8000.
- **Install on the iPad:** open the hosted address in Safari, then Share → Add to Home Screen.
- **Change pictures:** replace files in `img/` and raise the `CACHE` number in `sw.js`. Other edits reach the iPad by themselves on the second launch after they are published.

Timing: Wands are days, Cups are weeks, Swords are two-week steps and Pentacles are months, multiplied by the card's number (Page 11 to King 14).

Pictures: the 1909 Rider–Waite–Smith deck by Pamela Colman Smith (public domain), prepared from the scans in the MIT-licensed `tarot-elements` npm package.
