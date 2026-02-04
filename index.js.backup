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
