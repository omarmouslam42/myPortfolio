# Omar Abo Mouslam, portfolio

The portfolio site of a software developer in Giza, Egypt.

Live: https://omar-mouslam.vercel.app

## What is on the page

- **Hero** with a moving wall of screens and a message box that opens WhatsApp.
- **Things I've built**: project panels that stack on scroll. Each opens a dialog with its screens and tech.
- **Styles I can build for you**: six style samples drawn in code. They are not client projects.
- **Tools**: filter by kind and drag the cards to reorder them.
- **About** and **Contact**.
- Light and dark themes. The dark theme uses an orange accent, the light theme stays neutral.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4 and Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Edit the content

| What | Where |
| --- | --- |
| Name, contact details, projects, tools | `src/data/profile.ts` |
| Every sentence, in English and Arabic (the Arabic site is at `/ar`) | `src/i18n/dict.ts` |
| Project screens | `src/components/Previews.tsx` |
| Style samples | `src/components/StylePreviews.tsx` |
| Sample photos | `src/components/Photo.tsx` |
| Roma Design House screenshots | `public/work/roma/` |
| First Man Salon System screenshots | `public/work/firstman/` |
| Colours and themes | `src/app/globals.css` |

The `liveUrl` field on a project adds a button to the live site or system in its dialog. For projects in the "Websites" category the address also shows on the card.

## Screens

The Roma Design House screens are screenshots of [its live site](https://www.romadesignhouse.com). The First Man Salon System screens are screenshots of its sign-in page. The other project screens are drawn illustrations. Sample photos come from [Unsplash](https://unsplash.com) under the Unsplash License.

## Deploy

The site runs on Vercel. Once the GitHub repository is connected to the Vercel project, every push to `main` deploys it. Without that connection:

```bash
npx vercel deploy --prod
```
