# Hurevich Sugars Lab: map and reagents

Open the site: https://hurevich-lab.github.io/

A shared 3D map of the lab with a searchable reagent list. Lab members sign up, the lab admin approves them, and everyone works on the same map at the same time from any browser.

- `index.html`, `app.js`, `models.js`: the page and the 3D models
- `groups.js`: the kinds of material in the reagent filter, and the rules that suggest them from a name
- `dictate.js`: finds the fields of a reagent in a dictated sentence. The browser does the listening; no AI service is used
- `backend.js`: sign-in and live sharing through Supabase
- `config.js`: which Supabase project to use
- `database.sql`: the database table and its rules
- `accounts.sql`: personal accounts and who may do what
- `admin-only.sql`: things only the lab admin may do
- `delete-user.sql`: lets the lab admin delete accounts from the site

First time? Follow [SETUP.md](SETUP.md).

Reagent lists, layouts and backups live in the database, not in this repository. Do not upload them here: a public repository can be read by anyone.
