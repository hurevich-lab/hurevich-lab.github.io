# Setup

One person does this once. Lab mates only need the site's address: they create their own account there, and the admin approves it. Menu names can change slightly over time.

## 1. Create the database project
Open https://supabase.com/dashboard, sign in with GitHub, and create a project on the free plan. Supabase asks for a database password: let it generate one and keep it somewhere safe. The site does not use it.

## 2. Create the table and the rules
Open **SQL Editor**, paste everything from `database.sql`, and press **Run**.

## 3. Create the admin account
Open **Authentication > Users**, press **Add user > Create new user**, and turn on **Auto Confirm User**.
- Email: `lab@lab-map.example` exactly as written. It is only a label, and no mail is sent.
- Password: a long one that only the admin knows.

Then open **SQL Editor** again, paste everything from `accounts.sql`, and press **Run**. This makes that user the admin. Then do the same with `admin-only.sql`, `delete-user.sql` and `viewer-role.sql`.

To let lab mates sign up, open **Authentication > Sign In / Providers > Email** and turn off **Confirm email**, or set up your own mail server under **Emails**. Supabase's built-in mail only reaches members of your Supabase team. With confirmation off, nobody has checked that an email address is real, so approve only people you recognise.

## 4. Fill in config.js
Copy the **Project URL** and the **publishable key** from the project's API settings into `config.js`. Never use a key marked secret or service_role.

## 5. Load your lab
Open the site, log in as the admin, and choose `starting-layout.json` when the page asks for a layout file. Then press **Import** to add your reagent list. Never upload either file to this repository.

## Who can do what
| Access | See the lab | Reagents | Furniture and objects | Approve people |
|---|---|---|---|---|
| Waiting, or No access | no | no | no | no |
| View only | yes | search and see where they are | no | no |
| View and edit reagents | yes | yes | no | no |
| Edit reagents and furniture | yes | yes | yes | no |
| Admin | yes | yes | yes | yes |

Only the admin can also rename rooms, choose which objects can hold reagents (the **Object** tab, **Reagents can be kept here**), take grouped objects apart, and copy or move objects between rooms.

The admin changes this in the site's **Lab** tab, under **People**. The database enforces it, not only the page.

## Looking after it
- **Pausing:** a free Supabase project pauses after a week without use, for example over a long holiday. The owner restarts it from the Supabase dashboard.
- **Someone leaves the lab:** set them to **No access** in the Lab tab, or delete their account there. A deleted person can sign up again but sees nothing until approved.
- **Forgotten password:** in the Lab tab, under **People**, press the bin next to that person. They then sign up again with the same email, and the admin approves them.
- **Admin's own password:** the site cannot delete the admin account. The owner changes its password in Supabase.
- **Backups:** the free plan has no automatic backups. Use **Lab > Full backup** regularly and keep the file somewhere private.
