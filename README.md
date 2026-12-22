# Lab map and reagents

A shared 3D map of the lab with a searchable reagent list. Everyone who has the lab password can find, add, move and edit reagents and furniture at the same time, from any browser.

- `index.html`, `app.js`, `models.js`: the page and the 3D models
- `backend.js`: sign-in and live sharing through Firebase Realtime Database
- `config.js`: which Firebase project to use
- `firebase-rules.json`: the database rules that allow only the lab account

First time? Follow [SETUP.md](SETUP.md).

Reagent lists, layouts and backups live in the database, not in this repository. Do not upload them here: a public repository can be read by anyone.
