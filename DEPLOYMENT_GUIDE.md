# Han to Heart — Step-by-Step Deployment Guide

Follow these steps once, end to end. Every step is small.

---

## Step 0 — What you'll end up with

- The whole website source code stored in **GitHub** (so Hannah can edit it
  from any browser).
- The live website hosted on **Vercel**, automatically updating every time
  someone pushes a change to GitHub.
- A free temporary URL like `han-to-heart.vercel.app` that you can swap for
  a custom domain later in two clicks.

Total time: about **20 minutes**.

---

## Step 1 — Add the two image files

The project folder is at:

```
~/Documents/Claude/Projects/Hannah Website
```

Inside it, there's a folder called `public`. Drag the two image files into it
and rename them exactly as shown:

- `logo.png` — the circular sunset/heart logo
- `hannah.jpg` — the photo of Hannah on the mat

> The filenames need to match exactly (lowercase, no spaces). The code looks
> them up by name. After you're done, you can delete `public/README.txt`.

---

## Step 2 — Install Node.js (one-time, only if you don't have it)

Open Terminal (Cmd + Space → "Terminal") and run:

```bash
node -v
```

If it prints something like `v18.x.x` or higher, you're done — skip to Step 3.

If it says "command not found":

1. Go to https://nodejs.org
2. Download the **LTS** version (the big green button on the left).
3. Open the installer, click through the defaults.
4. Quit and reopen Terminal, then run `node -v` again to confirm.

---

## Step 3 — Test the site locally (optional but recommended)

In Terminal:

```bash
cd ~/Documents/Claude/Projects/Hannah\ Website
npm install
npm run dev
```

Open http://localhost:3000 in your browser. You should see the homepage with
Hannah's photo and the navigation across the top. Click around through the
tabs to confirm everything renders.

When you're done, press `Ctrl + C` in the Terminal to stop the local server.

> If you see broken images, double-check Step 1 — the files must be named
> `logo.png` and `hannah.jpg` exactly, inside the `public/` folder.

---

## Step 4 — Activate the contact form (Web3Forms)

The form is wired up but needs a free "access key" so emails actually reach
Hannah's inbox.

1. Go to https://web3forms.com
2. Type **`hantoheart@gmail.com`** into the "Get Access Key" field and submit.
3. Open Hannah's inbox — there will be a welcome email containing an access
   key (a long string of letters and numbers).
4. Open the file `components/ContactForm.jsx` in any text editor (TextEdit
   works; VS Code is nicer — https://code.visualstudio.com).
5. Find this line near the top:

   ```js
   const WEB3FORMS_ACCESS_KEY = "REPLACE_WITH_YOUR_WEB3FORMS_ACCESS_KEY";
   ```

   Paste the real access key in place of `REPLACE_WITH_YOUR_WEB3FORMS_ACCESS_KEY`
   (keep the quotation marks).
6. Save the file.

> Web3Forms' free plan is 250 submissions/month — more than enough.

---

## Step 5 — Push the code to GitHub

### 5a. Create a GitHub account (if needed)

If Hannah doesn't have one yet, sign up at https://github.com (free).
Recommended: use **`hantoheart@gmail.com`** for the account so it's hers.

### 5b. Create a new empty repository

1. Sign in to GitHub.
2. Click the **+** in the top-right → **New repository**.
3. Repository name: `han-to-heart`
4. Leave it **Public** (Vercel deploys public repos for free without limits).
5. **Do NOT** check "Add a README" or any other boxes — the repo needs to
   start empty.
6. Click **Create repository**.
7. On the next screen, copy the URL near the top — it'll look like
   `https://github.com/YOUR-USERNAME/han-to-heart.git`. You'll paste it in
   the next step.

### 5c. Push the code from your computer

In Terminal:

```bash
cd ~/Documents/Claude/Projects/Hannah\ Website
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/han-to-heart.git
git push -u origin main
```

> Replace `YOUR-USERNAME` with your actual GitHub username before running the
> `git remote add origin` line.

If git asks for a username/password during `git push`, GitHub no longer
accepts passwords — it wants a **personal access token** instead. The easier
path: install **GitHub Desktop** from https://desktop.github.com, sign in, and
publish the folder through the app. (You can skip the `git remote add` /
`git push` lines above if you go that route.)

Refresh the GitHub repo page — you should now see all the project files there.

---

## Step 6 — Deploy to Vercel

1. Go to https://vercel.com and click **Sign Up**.
2. Choose **Continue with GitHub** and authorize Vercel.
3. On the dashboard, click **Add New… → Project**.
4. Find `han-to-heart` in the list and click **Import**.
5. Vercel auto-detects it as a Next.js project. **Don't change any settings.**
6. Click **Deploy**.

Wait ~60 seconds. When it finishes, click **Visit** — your live site is up at
something like `https://han-to-heart.vercel.app`.

That's the temporary URL. Send it to anyone — it's permanent until you swap
it for a custom domain.

---

## Step 7 — Making future changes

Two ways:

### Option A — edit on GitHub (easiest, no install needed)

1. Open the repo on github.com.
2. Click into a file (e.g., `app/page.jsx`).
3. Click the **pencil icon** in the top-right.
4. Make your changes.
5. Scroll down, click **Commit changes**.
6. Vercel automatically redeploys in ~30 seconds. Refresh the live site.

### Option B — edit locally (better for big changes)

```bash
cd ~/Documents/Claude/Projects/Hannah\ Website
# make changes in your editor
git add .
git commit -m "describe what you changed"
git push
```

Vercel will deploy on every push.

---

## Step 8 — When you buy a real domain

1. Buy the domain anywhere (Namecheap, Google Domains, Cloudflare, etc.).
2. In the Vercel dashboard, open the project → **Settings → Domains**.
3. Type your new domain (e.g., `hantoheart.com`) and click **Add**.
4. Vercel shows you 1–2 DNS records to add at your domain registrar — copy
   them in.
5. Within a few minutes to a few hours, the site is live on the real domain
   (with HTTPS, automatically). The `vercel.app` URL keeps working too.

No code changes needed — the same site just answers on the new domain.

---

## Where things live (reference)

| Want to change…              | Edit this file                  |
| ---------------------------- | ------------------------------- |
| Home page copy               | `app/page.jsx`                  |
| Practices (3 sections)       | `app/practices/page.jsx`        |
| About Me bio                 | `app/about/page.jsx`            |
| Contact page copy            | `app/contact/page.jsx`          |
| Contact form behavior / key  | `components/ContactForm.jsx`    |
| Top navigation               | `components/Navigation.jsx`     |
| Footer / contact box         | `components/Footer.jsx`         |
| Site colors                  | `tailwind.config.js`            |
| Site title in browser tab    | `app/layout.jsx`                |
| Logo / hero photo            | `public/logo.png`, `public/hannah.jpg` |

---

That's it. Reach out if anything snags.
