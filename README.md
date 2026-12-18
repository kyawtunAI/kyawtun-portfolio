# Kyaw Tun — Portfolio

Personal portfolio of Kyaw Tun, AI Engineer (AI agents & AI automation).

**Live:** https://kyawtun.k-era.dev

Vite + React + TypeScript + Tailwind CSS v4, deployed on Vercel. Animated pieces come from
[React Bits](https://reactbits.dev) (installed with `npx shadcn@latest add @react-bits/<Name>-TS-TW`,
see `components.json`): Dot Grid, Decrypted Text, Split Text, Count Up, Spotlight Card, Logo Loop,
Scroll Reveal, Dock, Click Spark.

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # outputs dist/
```

All page text lives in `src/data/content.ts` (projects, skills) and the files in `src/sections/`.
Project screenshots are in `public/shots/`.
