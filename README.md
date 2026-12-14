# Portfólio — Jamily Leocadio (React + Vite + Tailwind)

## Rodar localmente

```bash
npm install
npm run dev
```

## Gerar versão de produção

```bash
npm run build
```

A pasta `dist` pode ser publicada na Vercel ou Netlify.

## Foto de perfil

Salve a foto em `public/perfil.jpg` e, em `src/App.jsx`, troque o cartão de código do `Hero` por:

```jsx
<img src="/perfil.jpg" alt="Jamily Leocadio" className="max-h-[420px] w-full border border-line object-cover" />
```
