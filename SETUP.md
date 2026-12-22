# Setup

One person does this once. You need a Google account and a GitHub account. Lab mates need neither. Menu names can change slightly over time.

## 1. Create the database project
1. Open https://console.firebase.google.com and create a project. You can turn Google Analytics off. Stay on the free Spark plan.
2. Open **Realtime Database** and choose **Create database**. Pick the location nearest you and **locked mode**.
3. Open the **Rules** tab, replace everything with the contents of `firebase-rules.json`, and press **Publish**.

## 2. Create the lab password
1. Open **Authentication**, press **Get started**, and enable **Email/Password** under **Sign-in method**.
2. On the **Users** tab, press **Add user**.
3. Email: `lab@lab-map.example` exactly as written. It is only a label, and no mail is sent.
4. Password: choose a long one, such as four random words. This is what your lab mates type.

## 3. Create the web app
In **Project settings**, under **Your apps**, add a **Web** app (`</>`). Skip Firebase Hosting. Firebase then shows a `firebaseConfig` block.

## 4. Fill in config.js
Copy the values with the same names into `config.js`. If `databaseURL` is missing, copy the address shown at the top of the Realtime Database page. It ends in `firebaseio.com` or `firebasedatabase.app`.

## 5. Put it on GitHub
1. Create a repository on GitHub. On the free plan it must be public for GitHub Pages to work.
2. Choose **Add file > Upload files** and drag in everything inside this folder. Do not upload `starting-layout.json`, reagent lists or backups.
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a few minutes the page shows your address: `https://YOUR-NAME.github.io/REPOSITORY/`

## 6. Load your lab
Open the address, enter your name and the lab password, and choose `starting-layout.json` when the page asks for a layout file. Then press **Import** to add your reagent list.

Send lab mates the address and the password, separately if you can.

## Looking after it
- **Someone leaves the lab:** in Firebase Authentication, delete the lab user and add it again straight away with the same email and a new password. Then tell everyone the new password.
- **Backups:** use **Lab > Full backup** now and then, and keep the file somewhere private.
- **Everyone shares one account.** Names in the change history are what people typed, so they are not proof of who made a change.
