# Setup

One person does this once. Lab mates only need the site's address and the lab password. Menu names can change slightly over time.

## 1. Create the database project
Open https://supabase.com/dashboard, sign in with GitHub, and create a project on the free plan. Supabase asks for a database password: let it generate one and keep it somewhere safe. The site does not use it.

## 2. Create the table and the rules
Open **SQL Editor**, paste everything from `database.sql`, and press **Run**.

## 3. Create the lab password
Open **Authentication > Users**, press **Add user > Create new user**, and turn on **Auto Confirm User**.
- Email: `lab@lab-map.example` exactly as written. It is only a label, and no mail is sent.
- Password: a long one, such as four random words. This is what lab mates type.

## 4. Fill in config.js
Copy the **Project URL** and the **publishable key** from the project's API settings into `config.js`. Never use a key marked secret or service_role.

## 5. Load your lab
Open the site, enter your name and the lab password, and choose `starting-layout.json` when the page asks for a layout file. Then press **Import** to add your reagent list. Never upload either file to this repository.

## Looking after it
- **Pausing:** a free Supabase project pauses after a week without use, for example over a long holiday. The owner restarts it from the Supabase dashboard.
- **Someone leaves the lab:** in Authentication, delete the lab user and create it again with the same email and a new password.
- **Backups:** the free plan has no automatic backups. Use **Lab > Full backup** regularly and keep the file somewhere private.
- **Everyone shares one account.** Names in the change history are what people typed, so they are not proof of who made a change.
