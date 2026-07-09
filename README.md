# CineMatch — Movie Recommendation System

A fully client-side movie recommendation engine built with React and Tailwind CSS, implementing both **content-based filtering** (Jaccard similarity on genres + themes) and **collaborative filtering** (Pearson correlation against mock user profiles). No backend, no external API calls — the entire system runs in the browser.

## Features

- 20-movie catalog with genre tags, interactive 5-star ratings, live search, and sort/filter controls
- **Content-based engine** — Jaccard similarity (`|A∩B| / |A∪B|`) blended across genres (70% weight) and thematic keywords (30% weight), computed against every movie you rate 4★ or 5★ and weighted by how highly you rated it
- **Collaborative engine** — Pearson correlation between your rating vector and 4 mock viewer profiles, with mean-centered rating prediction (the classic GroupLens formula), using only positively-correlated profiles
- Live "Similar Users" leaderboard showing real computed correlation percentages, not placeholders
- Genre-preference toggles that drive content-based recommendations before you've rated anything (cold start)
- "Try a Persona" quick-start that seeds your profile with a mock viewer's favorite movies
- Fully responsive dashboard layout — mobile drawer sidebar, desktop persistent sidebar

## Tech Stack

React 18 · Vite · Tailwind CSS · Lucide Icons

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
cinematch/
├── src/
│   ├── App.jsx         # Dataset, both recommendation algorithms, and all UI
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind directives
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## How the algorithms work

**Content-based** — For each movie you rate 4★+, the engine computes a similarity score against every unrated movie using Jaccard similarity on genres and on thematic keywords, then blends them (genres weighted higher). Scores across all your liked movies are combined as a rating-weighted average, so a movie you gave 5★ influences recommendations more than one you gave 4★.

**Collaborative** — Four mock profiles (Sci-Fi & Action Fanatic, Drama & Romance Aficionado, Comedy & Family Fun Seeker, Mystery/Horror/Crime Buff) each carry a full 20-movie rating vector. Pearson correlation measures how closely your ratings pattern-match theirs. For movies you haven't rated, the engine predicts your score using:

```
predicted = yourMean + Σ(similarity × (theirRating − theirMean)) / Σ|similarity|
```

using only profiles with positive correlation to you, so a harsh critic and a generous rater in the mock data don't bias predictions unfairly.

## License

MIT — feel free to fork and extend.
