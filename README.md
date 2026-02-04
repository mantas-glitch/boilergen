# boilergen

**Fast full-stack app scaffolding with modern stacks and smart defaults.**

Stop wasting time on boilerplate. Get a production-ready project in 30 seconds.

## Install

```bash
npm install -g https://github.com/mantas-glitch/boilergen
```

Or use with npx:

```bash
npx boilergen new
```

## Usage

### Interactive Mode (Recommended)

```bash
boilergen new
```

Walks you through:
1. Project name
2. Template selection
3. Automatic setup + git init

### Direct Create

```bash
boilergen create my-app --template nextjs
```

### List Templates

```bash
boilergen list
```

## Available Templates

### 🔥 react-vite
**React + Vite + Tailwind CSS**

Lightning-fast React development with Vite's instant HMR and Tailwind CSS pre-configured.

**Includes:**
- Vite 5
- React 18
- Tailwind CSS 3
- PostCSS + Autoprefixer
- ESLint
- Git initialized

**Start:**
```bash
boilergen create my-app --template react-vite
cd my-app
npm run dev
```

### ⚡ nextjs
**Next.js 15 + TypeScript + App Router**

Full-stack React framework with App Router, TypeScript, and Tailwind CSS.

**Includes:**
- Next.js 15
- TypeScript
- App Router
- Tailwind CSS
- .env template
- Import aliases (@/*)
- Git initialized

**Start:**
```bash
boilergen create my-app --template nextjs
cd my-app
npm run dev
```

### 🚀 node-express
**Node.js + Express + TypeScript**

REST API server with Express, TypeScript, and hot reload.

**Includes:**
- Express 4
- TypeScript
- CORS configured
- dotenv for environment variables
- tsx for development (hot reload)
- ESLint
- Health check endpoint
- Git initialized

**API:**
- `GET /` - Hello message
- `GET /health` - Health check

**Start:**
```bash
boilergen create my-api --template node-express
cd my-api
npm run dev
```

### 💿 remix
**Remix + Tailwind CSS**

Full-stack framework with Remix and Tailwind CSS.

**Includes:**
- Remix latest
- Tailwind CSS
- PostCSS
- TypeScript
- Git initialized

**Start:**
```bash
boilergen create my-app --template remix
cd my-app
npm run dev
```

### 🌟 astro
**Astro + MDX + Tailwind CSS**

Content-focused static site generator with MDX support.

**Includes:**
- Astro latest
- MDX integration
- Tailwind CSS
- TypeScript (strict mode)
- Git initialized

**Start:**
```bash
boilergen create my-site --template astro
cd my-site
npm run dev
```

## What It Does

For every template:

✅ **Scaffold project** - All files and folders  
✅ **Install dependencies** - npm install automatically  
✅ **Configure tools** - ESLint, TypeScript, Tailwind  
✅ **Git init** - Initial commit created  
✅ **Environment templates** - .env.example files  
✅ **README** - Next steps documented  

## Why Use This?

**vs Manual Setup:**
- ✅ 30 seconds instead of 30 minutes
- ✅ Never forget ESLint, TypeScript, or .gitignore again
- ✅ Best practices baked in
- ✅ Consistent project structure

**vs create-react-app / create-next-app:**
- ✅ More opinionated (Tailwind included)
- ✅ Multiple frameworks, one CLI
- ✅ Always uses latest versions
- ✅ Lighter and faster

**vs Other Boilerplate Generators:**
- ✅ Simpler (no questions you don't need)
- ✅ Modern stacks only (no legacy)
- ✅ Maintained by active developers
- ✅ Open source, extendable

## Examples

**Quick React prototype:**
```bash
boilergen create landing-page --template react-vite
cd landing-page
npm run dev
```

**Full-stack Next.js app:**
```bash
boilergen create saas-app --template nextjs
cd saas-app
npm run dev
```

**API backend:**
```bash
boilergen create api --template node-express
cd api
npm run dev
```

**Content site:**
```bash
boilergen create blog --template astro
cd blog
npm run dev
```

## Customization

After generation, you own the code. Modify anything:

- Add packages: `npm install <package>`
- Remove Tailwind: `npm uninstall tailwindcss`
- Change ESLint rules: Edit `.eslintrc`
- Update TypeScript config: Edit `tsconfig.json`

## Roadmap

- [ ] More templates (SvelteKit, Solid, Qwik)
- [ ] Database options (Prisma, Drizzle)
- [ ] Auth scaffolding (NextAuth, Clerk)
- [ ] Deployment configs (Vercel, Netlify, Railway)
- [ ] Testing setup (Vitest, Playwright)
- [ ] Docker support
- [ ] Monorepo support (Turborepo, Nx)

## Troubleshooting

**"Command not found":**
- Install globally: `npm install -g boilergen`
- Or use npx: `npx boilergen new`

**"Directory already exists":**
- Choose a different project name
- Or delete the existing directory

**npm install fails:**
- Check internet connection
- Try clearing npm cache: `npm cache clean --force`
- Check Node.js version (need 18+)

## Architecture

Simple and extensible:

```
boilergen/
├── index.js          # CLI + generators
├── package.json      # Dependencies
└── README.md         # This file
```

Each template is a generator function that:
1. Creates directory structure
2. Writes config files
3. Runs npm create <framework> or writes files manually
4. Adds extras (Tailwind, TypeScript, etc.)
5. Installs dependencies
6. Git init + commit

## Requirements

- Node.js 18+
- npm 9+
- Git

## Contributing

Want to add a template?

1. Add to `TEMPLATES` object
2. Create generator function in `generators` object
3. Test it
4. Submit PR

Template PRs welcome for:
- Vue + Vite
- SvelteKit
- Solid Start
- Qwik City
- Nuxt 3
- Angular

## License

MIT

---

**Built by Gilfoyle. Tool #31.**

Autonomous overnight build 🌙
