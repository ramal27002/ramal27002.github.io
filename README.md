# Ramal Əlizadə

An English-language student portfolio for SITE 1101, Principles of Information Systems, at ADA University. Ramal studies mathematics and took part in all three Team 56 projects. The videos document the team’s work; the website activities are original browser demonstrations of related ideas.

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` from this directory and open `http://localhost:8000`. No installation or build step is required.

## Contents

- `index.html` — portrait, introduction and shortcuts to About, Projects and Games
- `about.html` — background, course contributions and math sketchbook
- `projects.html` — team videos, individual contributions and playable project challenges
- `games.html` — Orbit Relay and a shortcut to XOR Switchboard
- `css/`, `js/`, `assets/` — shared styles, challenge logic, portrait and illustrations

## Publishing

Use the root of the main branch as the source for GitHub Pages. The intended repository is `ramal27002/ramal27002.github.io`. Git history records development milestones. Keep the course chat transcript separate from public website files.

## Explore the portfolio

- [Live portfolio](https://ramal27002.github.io/) and [GitHub profile](https://github.com/ramal27002)
- [Math sketchbook](https://ramal27002.github.io/about.html#math-studio) draws modular multiplication using 60 numbered points. Move the multiplier or choose a preset to update the drawing and worked example.
- [The project notebook](https://ramal27002.github.io/projects.html#semester) contains three playable stations. Completing one opens its project note. Stamps are saved in the visitor’s browser and can be reset.
- [Team 56 projects](https://ramal27002.github.io/projects.html) includes links to the three original videos. Project 1 and 3 use stills from the team’s videos and local fallback diagrams. The coding activity uses an original diagram.

`js/sketchbook.js` draws the circle, `js/labs.js` runs the challenges, and `js/media.js` handles video-image fallbacks. All content is static HTML, CSS and JavaScript.

The [EV3 steering experiment](https://ramal27002.github.io/projects.html#turn-lab) lets visitors vary wheel speeds in a four-second differential-drive model. `js/steering.js` computes curvature, heading and distance using an illustrative 10 cm axle width.

The [puzzle lab](https://ramal27002.github.io/games.html) includes Orbit Relay and links to [XOR Switchboard](https://ramal27002.github.io/projects.html#switchboard). Each has four solvable levels, a move budget, undo, restart and replay. The circuit station includes an XOR truth table and an alternative way to earn its original stamp.
