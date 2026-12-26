# Nexora Tech Solutions website

React 19, Vite and plain CSS, in Arabic (RTL) and English (LTR).

- `src/content.js`: every text and link, in both languages.
- `src/lib/liquid.js`: the liquid glass mark (WebGL). It lowers its own resolution on slow devices and falls back to a flat mark without WebGL.
- `src/components/Hero.jsx`: the opening scene and the hero. The opening plays once per visitor (`nexora-intro-2027` in localStorage).
- `src/index.css`: colours are the variables at the top.
- `src/assets/work/`: screenshots of the client websites.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
