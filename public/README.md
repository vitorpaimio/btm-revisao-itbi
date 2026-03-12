# Pasta public/

No Vite, tudo que está em `public/` é copiado para a **raiz** do build (`dist/`). URLs absolutas no código (ex: `/favicon.png`, `/assets/logos/logo.png`) devem apontar para arquivos que existam aqui.

## Assets referenciados no projeto

| URL no código | Arquivo em public/ |
|---------------|--------------------|
| `/favicon.png` | `favicon.png` |
| `/assets/backgrounds/hero-bg.png` | `assets/backgrounds/hero-bg.png` |
| `/assets/logos/logo-btm-branco.png` | `assets/logos/logo-btm-branco.png` |
| `/assets/logos/logo-btm-preto.png` | `assets/logos/logo-btm-preto.png` |

**Não coloque** assets em `src/` ou na raiz do projeto se forem referenciados com `/` — em produção isso gera 404.

Se o deploy for em **subpath** (ex: `https://site.com/meu-projeto/`), configure `base: '/meu-projeto/'` em `vite.config.ts`.
