# VELKARO GT-1

A concept site for the **VELKARO GT-1**, a fictional electric grand tourer. The brand, the car, the figures and the prices are all made up.

**Live:** https://tygovansteenpaal.github.io/velkaro-gt1/

![VELKARO GT-1](public/images/studio.jpg)

## Stack

- **React 19** with TypeScript
- **Vite** for the dev server and build
- **GitHub Actions** builds and deploys to GitHub Pages

## Features

- Loader that counts to 100, then a starfield hero where the headline builds letter by letter
- Statement where each word lights up as you scroll, with accent words in the chosen colour
- Rotated marquee band and spec counters that count up when they come into view
- Sticky stacked drive scenes that shrink and darken as the next one slides over
- Live configurator: the light accent recolours the whole site through one CSS variable, and battery and wheel choices update the price
- Custom cursor and a layout that works on phones

## Project structure

```
src/
  App.tsx              page layout and the shared accent state
  main.tsx
  styles.css
  data/car.ts          specs, scenes and configurator options
  hooks/               useScroll, useInView, useCountUp
  components/          Loader, Cursor, Header, Hero, Starfield, SplitText, Statement,
                       Band, Specs, Scenes, Night, Configurator, Details, Footer
public/images/         images generated with Higgsfield
.github/workflows/     build and deploy
```

## Run it locally

```bash
npm install
npm run dev
```

Lint with `npm run lint`. Build with `npm run build`; the output goes to `dist/`.

## Credits

Concept, design and code by [Tygo van Steenpaal](https://github.com/tygovansteenpaal). Images generated with Higgsfield.
