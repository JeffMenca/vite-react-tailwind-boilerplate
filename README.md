# Vite + React + TypeScript + Tailwind CSS Boilerplate

A modern, production-ready boilerplate for building scalable React applications with TypeScript and Tailwind CSS.

## ✨ Features

- ⚡️ **Vite** - Lightning fast build tool
- ⚛️ **React 19** - Latest React with new features
- 🔷 **TypeScript** - Full type safety
- 🎨 **Tailwind CSS v4** - Utility-first CSS framework (configured with official Vite plugin)
- 🛣️ **React Router v7** - Client-side routing
- 📏 **ESLint** - Code linting with modern flat config
- 💅 **Prettier** - Code formatting
- 🐕 **Husky** - Git hooks
- 🚫 **lint-staged** - Run linters on staged files
- 🔄 **CI/CD** - GitHub Actions workflow included
- 📁 **Feature-based architecture** - Scalable folder structure

## 🚀 Quick Start

### 1. Use this template

Click the "Use this template" button on GitHub or clone the repository:

```bash
git clone <your-repo-url>
cd vite-react-tailwind-jeffmenca-boilerplate
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📜 Available Scripts

| Script                 | Description               |
| ---------------------- | ------------------------- |
| `npm run dev`          | Start development server  |
| `npm run build`        | Build for production      |
| `npm run preview`      | Preview production build  |
| `npm run lint`         | Run ESLint                |
| `npm run lint:fix`     | Fix ESLint errors         |
| `npm run format`       | Format code with Prettier |
| `npm run format:check` | Check code formatting     |

## 📁 Project Structure

```
src/
├── app/              # Application configuration
│   └── router.tsx    # React Router setup
├── assets/           # Static assets
├── components/       # Shared components
│   └── Navbar.tsx
├── features/         # Feature-based modules
│   └── dashboard/
│       └── pages/
│           └── DashboardPage.tsx
├── App.tsx           # Root component
├── main.tsx          # Application entry point
└── index.css         # Global styles + Tailwind imports
```

## 🎨 Tailwind CSS Configuration

This boilerplate uses the **official Tailwind CSS v4 Vite plugin** as recommended in the [official documentation](https://tailwindcss.com/docs/installation/using-vite).

- **Plugin**: `@tailwindcss/vite` is configured in `vite.config.ts`
- **Import**: `@import "tailwindcss";` in `src/index.css`
- **No config file needed**: Tailwind v4 works without `tailwind.config.js` (but you can add one for customization)

### Adding custom Tailwind configuration (optional)

Create a `tailwind.config.js` file if you need custom theme or plugins:

```js
export default {
  theme: {
    extend: {
      colors: {
        brand: "#your-color",
      },
    },
  },
  plugins: [],
};
```

## 🌍 Environment Variables

1. Copy `.env.example` to `.env`
2. Add your environment variables (must be prefixed with `VITE_`)

```bash
cp .env.example .env
```

## 🐕 Git Hooks

Husky is configured to run linting and formatting on pre-commit:

- **lint-staged** runs ESLint and Prettier on staged files
- Configuration in `.lintstagedrc.json`

To enable git hooks after cloning:

```bash
npm run prepare
```

## 🔍 VS Code Setup

Recommended extensions are listed in `.vscode/extensions.json`:

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets

Settings in `.vscode/settings.json` enable format-on-save and ESLint auto-fix.

## 📦 Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder, ready to be deployed to any static hosting service.

### Preview production build locally

```bash
npm run preview
```

## 🚀 Deployment

This project can be deployed to:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag & drop `dist` folder
- **GitHub Pages**: Use GitHub Actions workflow
- **Any static hosting**: Upload `dist` folder

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Vite](https://vite.dev/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Ready to build something amazing?** 🚀

Replace this content with your project description, update the repository URL in `package.json`, and start coding!
