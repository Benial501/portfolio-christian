# Portfolio — Christian Maiolo

Portfolio personale di Christian Maiolo, Junior Web Developer.

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router
- Deploy pronto per Vercel

## Avvio

```bash
npm install
npm run dev
```

Build di produzione:

```bash
npm run build
npm run preview
```

## Personalizzazione

| Cosa | Dove |
|------|------|
| Foto profilo | Sostituisci `src/assets/profile/profile-placeholder.svg` oppure passa un nuovo `src` a `ProfileImage` |
| Progetti | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Esperienze | `src/data/experiences.ts` |
| Timeline | `src/data/timeline.ts` |
| Email / social | `src/sections/Contact.tsx` e `src/components/Footer.tsx` |
| CV | Metti il PDF in `public/cv/christian-maiolo-cv.pdf` |

## Deploy su Vercel

1. Collega il repository a Vercel
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output: `dist`

`vercel.json` gestisce già il routing SPA.
