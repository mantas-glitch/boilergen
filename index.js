#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import prompts from 'prompts';
import { execSync } from 'child_process';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const program = new Command();

const TEMPLATES = {
  'react-vite': {
    name: 'React + Vite + Tailwind',
    description: 'Lightning-fast React with Vite and Tailwind CSS',
  },
  'nextjs': {
    name: 'Next.js 15 + TypeScript + App Router',
    description: 'Full-stack React with Next.js, TypeScript, and App Router',
  },
  'node-express': {
    name: 'Node.js + Express + TypeScript',
    description: 'REST API with Express and TypeScript',
  },
  'remix': {
    name: 'Remix + Tailwind',
    description: 'Full-stack with Remix and Tailwind CSS',
  },
  'astro': {
    name: 'Astro + MDX + Tailwind',
    description: 'Content-focused site with Astro',
  },
  'nextjs-saas': {
    name: 'Next.js SaaS Starter',
    description: 'Full SaaS with Auth, Payments, Dashboard',
  },
};

// Template generators
const generators = {
  'react-vite': (projectName, projectPath) => {
    const spinner = ora('Creating React + Vite project...').start();
    
    try {
      // Use Vite to create project
      execSync(`npm create vite@latest ${projectName} -- --template react`, {
        stdio: 'pipe',
        cwd: process.cwd()
      });
      
      spinner.text = 'Adding Tailwind CSS...';
      
      // Add Tailwind
      execSync('npm install -D tailwindcss postcss autoprefixer', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      execSync('npx tailwindcss init -p', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      // Update tailwind.config.js
      writeFileSync(join(projectPath, 'tailwind.config.js'), `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
`);
      
      // Update index.css
      writeFileSync(join(projectPath, 'src/index.css'), `@tailwind base;
@tailwind components;
@tailwind utilities;
`);
      
      spinner.text = 'Installing dependencies...';
      execSync('npm install', { stdio: 'pipe', cwd: projectPath });
      
      // Git init
      execSync('git init', { stdio: 'pipe', cwd: projectPath });
      execSync('git add .', { stdio: 'pipe', cwd: projectPath });
      execSync('git commit -m "Initial commit: React + Vite + Tailwind"', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      spinner.succeed('React + Vite + Tailwind project created!');
      return true;
    } catch (e) {
      spinner.fail(`Failed: ${e.message}`);
      return false;
    }
  },
  
  'nextjs': (projectName, projectPath) => {
    const spinner = ora('Creating Next.js project...').start();
    
    try {
      execSync(`npx create-next-app@latest ${projectName} --typescript --tailwind --app --no-src-dir --import-alias "@/*" --use-npm`, {
        stdio: 'pipe',
        cwd: process.cwd()
      });
      
      spinner.text = 'Setting up project...';
      
      // Add .env.local template
      writeFileSync(join(projectPath, '.env.local.example'), `# API Keys
# NEXT_PUBLIC_API_URL=
# DATABASE_URL=
`);
      
      // Git init
      execSync('git init', { stdio: 'pipe', cwd: projectPath });
      execSync('git add .', { stdio: 'pipe', cwd: projectPath });
      execSync('git commit -m "Initial commit: Next.js + TypeScript + App Router"', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      spinner.succeed('Next.js project created!');
      return true;
    } catch (e) {
      spinner.fail(`Failed: ${e.message}`);
      return false;
    }
  },
  
  'node-express': (projectName, projectPath) => {
    const spinner = ora('Creating Node.js + Express project...').start();
    
    try {
      mkdirSync(projectPath, { recursive: true });
      
      // package.json
      const pkg = {
        name: projectName,
        version: '1.0.0',
        type: 'module',
        main: 'src/index.js',
        scripts: {
          dev: 'tsx watch src/index.ts',
          build: 'tsc',
          start: 'node dist/index.js',
          lint: 'eslint src',
        },
        dependencies: {
          express: '^4.18.2',
          cors: '^2.8.5',
          dotenv: '^16.3.1',
        },
        devDependencies: {
          '@types/express': '^4.17.21',
          '@types/cors': '^2.8.17',
          '@types/node': '^20.10.0',
          typescript: '^5.3.3',
          tsx: '^4.7.0',
          eslint: '^8.55.0',
        },
      };
      
      writeFileSync(join(projectPath, 'package.json'), JSON.stringify(pkg, null, 2));
      
      // tsconfig.json
      writeFileSync(join(projectPath, 'tsconfig.json'), `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "node",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
`);
      
      // src/index.ts
      mkdirSync(join(projectPath, 'src'), { recursive: true });
      writeFileSync(join(projectPath, 'src/index.ts'), `import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello from ${projectName}!' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(\`🚀 Server running on http://localhost:\${PORT}\`);
});
`);
      
      // .env.example
      writeFileSync(join(projectPath, '.env.example'), `PORT=3000
NODE_ENV=development
`);
      
      // .gitignore
      writeFileSync(join(projectPath, '.gitignore'), `node_modules/
dist/
.env
*.log
.DS_Store
`);
      
      // README.md
      writeFileSync(join(projectPath, 'README.md'), `# ${projectName}

Node.js + Express + TypeScript API

## Setup

\`\`\`bash
npm install
cp .env.example .env
\`\`\`

## Development

\`\`\`bash
npm run dev
\`\`\`

## Build

\`\`\`bash
npm run build
npm start
\`\`\`

## API

- \`GET /\` - Hello message
- \`GET /health\` - Health check
`);
      
      spinner.text = 'Installing dependencies...';
      execSync('npm install', { stdio: 'pipe', cwd: projectPath });
      
      // Git init
      execSync('git init', { stdio: 'pipe', cwd: projectPath });
      execSync('git add .', { stdio: 'pipe', cwd: projectPath });
      execSync('git commit -m "Initial commit: Node.js + Express + TypeScript"', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      spinner.succeed('Node.js + Express project created!');
      return true;
    } catch (e) {
      spinner.fail(`Failed: ${e.message}`);
      return false;
    }
  },
  
  'remix': (projectName, projectPath) => {
    const spinner = ora('Creating Remix project...').start();
    
    try {
      execSync(`npx create-remix@latest ${projectName} --template remix-run/remix/templates/remix --package-manager npm --yes`, {
        stdio: 'pipe',
        cwd: process.cwd()
      });
      
      spinner.text = 'Adding Tailwind...';
      
      execSync('npm install -D tailwindcss postcss autoprefixer', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      execSync('npx tailwindcss init -p', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      // Git init
      execSync('git init', { stdio: 'pipe', cwd: projectPath });
      execSync('git add .', { stdio: 'pipe', cwd: projectPath });
      execSync('git commit -m "Initial commit: Remix + Tailwind"', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      spinner.succeed('Remix project created!');
      return true;
    } catch (e) {
      spinner.fail(`Failed: ${e.message}`);
      return false;
    }
  },
  
  'astro': (projectName, projectPath) => {
    const spinner = ora('Creating Astro project...').start();
    
    try {
      execSync(`npm create astro@latest ${projectName} -- --template minimal --install --git --typescript strict --yes`, {
        stdio: 'pipe',
        cwd: process.cwd()
      });
      
      spinner.text = 'Adding Tailwind and MDX...';
      
      execSync('npx astro add tailwind mdx --yes', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      spinner.succeed('Astro project created!');
      return true;
    } catch (e) {
      spinner.fail(`Failed: ${e.message}`);
      return false;
    }
  },
  
  'nextjs-saas': (projectName, projectPath) => {
    const spinner = ora('Creating Next.js SaaS project...').start();
    
    try {
      mkdirSync(projectPath, { recursive: true });
      
      // package.json with SaaS essentials
      const pkg = {
        name: projectName,
        version: '1.0.0',
        private: true,
        scripts: {
          dev: 'next dev',
          build: 'next build',
          start: 'next start',
          lint: 'next lint',
        },
        dependencies: {
          'next': '^15.0.0',
          'react': '^18.3.0',
          'react-dom': '^18.3.0',
          '@clerk/nextjs': '^6.0.0',
          'stripe': '^17.0.0',
          '@prisma/client': '^6.0.0',
        },
        devDependencies: {
          'typescript': '^5.3.0',
          '@types/node': '^20.0.0',
          '@types/react': '^18.3.0',
          '@types/react-dom': '^18.3.0',
          'tailwindcss': '^3.4.0',
          'postcss': '^8.4.0',
          'autoprefixer': '^10.4.0',
          'prisma': '^6.0.0',
          'eslint': '^8.0.0',
          'eslint-config-next': '^15.0.0',
        },
      };
      
      writeFileSync(join(projectPath, 'package.json'), JSON.stringify(pkg, null, 2));
      
      // tsconfig.json
      writeFileSync(join(projectPath, 'tsconfig.json'), `{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
`);
      
      // next.config.js
      writeFileSync(join(projectPath, 'next.config.js'), `/** @type {import('next').NextConfig} */
const nextConfig = {}
module.exports = nextConfig
`);
      
      // tailwind.config.js
      writeFileSync(join(projectPath, 'tailwind.config.js'), `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: { extend: {} },
  plugins: [],
}
`);
      
      // postcss.config.js
      writeFileSync(join(projectPath, 'postcss.config.js'), `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`);
      
      // .env.local.example
      writeFileSync(join(projectPath, '.env.local.example'), `# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
`);
      
      // .gitignore
      writeFileSync(join(projectPath, '.gitignore'), `node_modules/
.next/
.env.local
.env
*.log
.DS_Store
`);
      
      // app/layout.tsx
      mkdirSync(join(projectPath, 'app'), { recursive: true });
      writeFileSync(join(projectPath, 'app/layout.tsx'), `import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '${projectName}',
  description: 'Built with Next.js SaaS Starter',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={inter.className}>{children}</body>
      </html>
    </ClerkProvider>
  )
}
`);
      
      // app/globals.css
      writeFileSync(join(projectPath, 'app/globals.css'), `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground: #000;
  --background: #fff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --foreground: #fff;
    --background: #000;
  }
}

body {
  color: var(--foreground);
  background: var(--background);
}
`);
      
      // app/page.tsx
      writeFileSync(join(projectPath, 'app/page.tsx'), `import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from '@clerk/nextjs'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">${projectName}</h1>
      
      <SignedOut>
        <div className="space-x-4">
          <SignInButton mode="modal">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Sign Up
            </button>
          </SignUpButton>
        </div>
      </SignedOut>
      
      <SignedIn>
        <div className="flex flex-col items-center gap-4">
          <p className="text-lg">Welcome to your SaaS dashboard!</p>
          <UserButton afterSignOutUrl="/" />
        </div>
      </SignedIn>
      
      <div className="mt-16 text-sm text-gray-600">
        <p>✓ Auth (Clerk)</p>
        <p>✓ Payments (Stripe)</p>
        <p>✓ Database (Prisma + PostgreSQL)</p>
        <p>✓ Styling (Tailwind CSS)</p>
      </div>
    </main>
  )
}
`);
      
      // app/api/webhooks/stripe/route.ts
      mkdirSync(join(projectPath, 'app/api/webhooks/stripe'), { recursive: true });
      writeFileSync(join(projectPath, 'app/api/webhooks/stripe/route.ts'), `import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
})

export async function POST(req: Request) {
  const body = await req.text()
  const signature = headers().get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    return new NextResponse(\`Webhook Error: \${err}\`, { status: 400 })
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      // Handle successful checkout
      break
    case 'customer.subscription.updated':
      // Handle subscription update
      break
    case 'customer.subscription.deleted':
      // Handle subscription cancellation
      break
    default:
      console.log(\`Unhandled event type \${event.type}\`)
  }

  return NextResponse.json({ received: true })
}
`);
      
      // README.md
      writeFileSync(join(projectPath, 'README.md'), `# ${projectName}

Next.js SaaS Starter with Auth, Payments, and Database

## Features

- ✅ **Authentication** - Clerk (email, social, passwordless)
- ✅ **Payments** - Stripe subscriptions & webhooks
- ✅ **Database** - Prisma + PostgreSQL
- ✅ **Styling** - Tailwind CSS + Dark mode
- ✅ **TypeScript** - Full type safety
- ✅ **Modern Stack** - Next.js 15 App Router

## Setup

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Set up environment variables:
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

3. Configure Clerk:
   - Create account at https://clerk.com
   - Create application
   - Copy API keys to .env.local

4. Configure Stripe:
   - Create account at https://stripe.com
   - Get API keys from Dashboard
   - Add webhook endpoint: /api/webhooks/stripe

5. Set up database:
\`\`\`bash
npx prisma init
npx prisma db push
\`\`\`

## Development

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000

## Next Steps

1. **Add database schema** - Edit \`prisma/schema.prisma\`
2. **Create dashboard pages** - Add routes in \`app/(dashboard)/\`
3. **Add pricing plans** - Create \`app/pricing/page.tsx\`
4. **Set up payment flow** - Use Stripe Checkout
5. **Add admin panel** - Protected routes for admin users

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- Clerk Auth
- Stripe Payments
- Prisma ORM
- PostgreSQL

## Deploy

Deploy to Vercel with one click:

\`\`\`bash
vercel --prod
\`\`\`

Don't forget to set environment variables in Vercel dashboard!
`);
      
      // prisma/schema.prisma
      mkdirSync(join(projectPath, 'prisma'), { recursive: true });
      writeFileSync(join(projectPath, 'prisma/schema.prisma'), `generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  clerkId   String   @unique
  email     String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  subscriptions Subscription[]
}

model Subscription {
  id               String   @id @default(cuid())
  userId           String
  user             User     @relation(fields: [userId], references: [id])
  stripeCustomerId String   @unique
  status           String
  priceId          String
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}
`);
      
      spinner.text = 'Installing dependencies...';
      execSync('npm install', { stdio: 'pipe', cwd: projectPath });
      
      // Git init
      execSync('git init', { stdio: 'pipe', cwd: projectPath });
      execSync('git add .', { stdio: 'pipe', cwd: projectPath });
      execSync('git commit -m "Initial commit: Next.js SaaS Starter"', {
        stdio: 'pipe',
        cwd: projectPath
      });
      
      spinner.succeed('Next.js SaaS project created!');
      return true;
    } catch (e) {
      spinner.fail(`Failed: ${e.message}`);
      return false;
    }
  },
};

program
  .name('boilergen')
  .description('Fast full-stack app scaffolding with modern stacks')
  .version('1.0.0');

program
  .command('new')
  .description('Create a new project (interactive)')
  .action(async () => {
    console.log(chalk.bold('\n🚀 Boilerplate Generator\n'));
    
    const response = await prompts([
      {
        type: 'text',
        name: 'projectName',
        message: 'Project name:',
        validate: (value) => value.length > 0 || 'Project name required',
      },
      {
        type: 'select',
        name: 'template',
        message: 'Choose a template:',
        choices: Object.entries(TEMPLATES).map(([key, { name, description }]) => ({
          title: name,
          description,
          value: key,
        })),
      },
    ]);
    
    if (!response.projectName || !response.template) {
      console.log(chalk.yellow('\nCancelled.'));
      return;
    }
    
    const { projectName, template } = response;
    const projectPath = join(process.cwd(), projectName);
    
    if (existsSync(projectPath)) {
      console.log(chalk.red(`\nError: Directory ${projectName} already exists\n`));
      return;
    }
    
    console.log('');
    const success = generators[template](projectName, projectPath);
    
    if (success) {
      console.log(chalk.green.bold('\n✓ Project created successfully!\n'));
      console.log(chalk.dim('Next steps:\n'));
      console.log(`  cd ${projectName}`);
      console.log(`  npm run dev\n`);
    }
  });

program
  .command('create <project-name>')
  .description('Create a new project')
  .option('-t, --template <template>', 'Template to use', 'react-vite')
  .action((projectName, options) => {
    const template = options.template;
    
    if (!TEMPLATES[template]) {
      console.log(chalk.red(`\nError: Unknown template "${template}"\n`));
      console.log(chalk.dim('Available templates:'));
      Object.entries(TEMPLATES).forEach(([key, { name }]) => {
        console.log(`  ${key} - ${name}`);
      });
      console.log('');
      return;
    }
    
    const projectPath = join(process.cwd(), projectName);
    
    if (existsSync(projectPath)) {
      console.log(chalk.red(`\nError: Directory ${projectName} already exists\n`));
      return;
    }
    
    console.log(chalk.bold(`\n🚀 Creating ${TEMPLATES[template].name} project...\n`));
    
    const success = generators[template](projectName, projectPath);
    
    if (success) {
      console.log(chalk.green.bold('\n✓ Project created successfully!\n'));
      console.log(chalk.dim('Next steps:\n'));
      console.log(`  cd ${projectName}`);
      console.log(`  npm run dev\n`);
    }
  });

program
  .command('list')
  .description('List available templates')
  .action(() => {
    console.log(chalk.bold('\nAvailable Templates:\n'));
    Object.entries(TEMPLATES).forEach(([key, { name, description }]) => {
      console.log(`${chalk.cyan(key)}`);
      console.log(`  ${name}`);
      console.log(`  ${chalk.dim(description)}\n`);
    });
  });

program.parse();
