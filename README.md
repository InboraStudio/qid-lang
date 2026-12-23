# QID and Quinland documentation

The site at https://qid-lang.vercel.app: lessons, a reference and a playground for `.qid`, the language of Quin OS, and documentation for Quinland, the desktop written in it.

It is a Next.js 15 app with TypeScript and Tailwind. The examples run in the real engine, compiled to WebAssembly in `public/qid/engine.wasm`.

## Working on it

```bash
npm install
npm run dev
```

The pages are Markdown in `content/learn`, `content/quinland` and `content/reference`. The programs are in `programs/`: apps, shells and the algorithms of the lab. `src/content/programs.ts` lists them, with their titles.

`npm run content` turns both into the `*.gen.ts` files and the `llms.txt` files. `npm run dev` and `npm run build` do that first by themselves.

## Checking it

```bash
npm run check
```

This runs every program, every `.qid` snippet in the pages and every algorithm in the engine, and compares what the algorithms give with the right answers. `node scripts/qid.mjs shot file.qid out.png` makes a picture of one program.

```bash
npm run lint
npm run build
```

## The engine

It is built in the Quin OS repository, from `userspace/qid`:

```bash
sh web/build.sh path/to/qid-lang/public/qid
```

Do that after the language has changed, and run the check again.

Pushing to `main` puts the site online.
