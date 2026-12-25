# Portfolio

A Next.js and React site based on a Stitch design, with a 3D background made with Three.js and text motion made with Motion.

## Run it

Requires Node.js 22 or later.

```
npm install
npm run dev
```

Then open http://localhost:3000. On Windows, double-clicking `start.cmd` does all of this.

## Put it online with Vercel

1. Push this folder to GitHub, then import the repository at https://vercel.com/new. The default settings work.
2. Before you press Deploy, add the environment variable `RESEND_API_KEY` with your Resend key. If the site is already online, add it under Settings, Environment Variables, then redeploy.

## Contact form

Messages go through Resend to the `inbox` address in `src/app/api/contact/route.ts`. That must be the address the Resend account was created with, until a domain is verified at https://resend.com/domains.

On your own computer, put the key in `.env.local`:

```
RESEND_API_KEY=your_key
```

The key is secret. `.env.local` is ignored by Git, so it never reaches GitHub.

## Where things are

- `src/content.ts`: all text on the site. It comes from my resume, not from Stitch.
- `src/components/`: one file per section.
- `src/app/api/contact/route.ts`: emails contact form messages.
- `src/components/scene/`: the 3D background.
- `tailwind.config.ts`: colours and spacing from the Stitch design, and the site's own type sizes.
- `design/stitch.html`: the last design downloaded from Stitch. Don't edit it by hand.

## Update after a design change

Set a Stitch API key in the `STITCH_API_KEY` environment variable, and never commit it. `npm run sync` downloads the current design into `design/stitch.html`. The difference then has to be applied to the theme and components. Keep the text in `src/content.ts`, because the design holds sample text.
