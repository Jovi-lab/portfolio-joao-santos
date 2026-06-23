# Portfólio João Santos

Site-portfólio profissional em português do Brasil, criado com Next.js, TypeScript, Tailwind CSS e Lucide React.

## Requisitos

- Node.js 20 ou superior.
- npm como gerenciador de pacotes.

## Como executar localmente

Instale as dependências:

```bash
npm install
```

Execute o servidor local:

```bash
npm run dev
```

Abra `http://localhost:3000` no navegador.

## Build de produção

```bash
npm run build
```

## Publicação na Vercel

1. Envie o projeto para um repositório Git.
2. Acesse a Vercel e importe o repositório.
3. Mantenha as configurações padrão para Next.js:
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: deixe em branco
4. Confirme o deploy somente quando quiser publicar.

Este projeto não usa backend, banco de dados, login, formulário ou APIs próprias.

## Segurança

O projeto configura headers básicos no Next.js:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Links externos abertos em nova aba usam `rel="noopener noreferrer"`.

## Estrutura

- `app/`: páginas, layout e estilos globais.
- `components/`: seções reutilizáveis do portfólio.
- `data/projects.ts`: dados dos projetos exibidos no site.
- `data/profile.ts`: links públicos e dados de navegação.
