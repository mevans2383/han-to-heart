# Han to Heart

A small, hand-built website for Hannah's yoga and breathwork practice.
Built with [Next.js](https://nextjs.org) and [Tailwind CSS](https://tailwindcss.com),
deployed on [Vercel](https://vercel.com).

## Pages

- `/` — Home
- `/practices` — Private training, Sol Seek community classes, Boga at Culture Brewing Co.
- `/about` — About Me
- `/contact` — Contact form (powered by [Web3Forms](https://web3forms.com), forwards to `hantoheart@gmail.com`)

## Editing content

Most copy lives directly inside the files in `app/`. To change the words on the
home page, open `app/page.jsx`. To change the practices, open
`app/practices/page.jsx`. Every page is a single file — search for the text
you want to change and edit it.

You can edit on GitHub directly (click the pencil icon on any file), and Vercel
will redeploy automatically when changes hit `main`.

## Local development (optional)

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Activating the contact form

Open `components/ContactForm.jsx` and follow the comment block at the top —
you'll paste in a free Web3Forms access key tied to `hantoheart@gmail.com`.

## Images

Two image files belong in `/public`:

- `logo.png` — the Han to Heart logo
- `hannah.jpg` — the portrait used on the home and about pages

See `public/README.txt` for details.
