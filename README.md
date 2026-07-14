# Africa Hall of Fame

This is the official web project for the Africa Hall of Fame, a platform dedicated to celebrating the game-changers, innovators, and legends shaping the African continent's future. It's built with Next.js and features a modern, cinematic design with rich animations.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

The project follows a standard Next.js App Router structure, with a clear separation of concerns.

```
/
├── public/
│   └── # Static assets like images, fonts, etc.
├── src/
│   ├── app/
│   │   └── # Next.js App Router pages and layouts.
│   ├── components/
│   │   ├── ui/
│   │   │   └── # Core UI components (e.g., Button, Dialog) from shadcn/ui.
│   │   ├── AboutSection.tsx
│   │   ├── Footer.tsx
│   │   ├── GoatAwardsSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── InducteeGallery.tsx
│   │   └── SponsorsSection.tsx
│   └── lib/
│       └── utils.ts # Utility functions, e.g., for Tailwind class merging.
├── next.config.js # Next.js configuration.
├── package.json
├── README.md # This file.
└── tsconfig.json
```

### Explanation of Directories

*   **`/public`**: This directory contains all static assets that are served directly. This includes images like logos, background montages, and sponsor logos.
*   **`/src`**: This is the main application source directory.
    *   **`/src/app`**: The heart of the Next.js application, using the App Router. It contains all routes, pages, and layouts.
    *   **`/src/components`**: This folder houses all the React components.
        *   **`/src/components/ui`**: Contains low-level, reusable UI components like `Button` and `Dialog`, which are based on `shadcn/ui`.
        *   **Section Components**: Files like `HeroSection.tsx`, `GoatAwardsSection.tsx`, etc., are the major building blocks of the landing page, each representing a distinct section.
    *   **`/src/lib`**: Contains library code and helper functions. `utils.ts` is a common place for utility functions, such as the `cn` function for conditional class names with Tailwind CSS.

## Key Technologies

*   **Framework**: Next.js (using the App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS for utility-first styling.
*   **UI Components**: shadcn/ui for composable and accessible UI components.
*   **Animation**: Framer Motion for declarative animations.
*   **Icons**: Lucide React for icons.

## Contributing

We welcome contributions from the community! If you'd like to contribute, please follow these guidelines.

### Development Workflow

1.  **Fork the repository** and clone it to your local machine.
2.  **Create a new branch** for your feature or bug fix: `git checkout -b feat/your-feature-name` or `git checkout -b fix/your-bug-fix`.
3.  **Make your changes**. Ensure you follow the project's coding style.
4.  **Commit your changes** with a descriptive commit message. We follow the Conventional Commits specification.
5.  **Push your branch** to your fork: `git push origin feat/your-feature-name`.
6.  **Open a Pull Request** to the `main` branch of the original repository.

### Coding Style

*   This project uses Prettier for code formatting. Please run your formatter before committing to ensure your code is consistent.
*   Follow the existing code patterns and component structure.
*   Write clear and concise component names, variables, and functions.

### Pull Request Process

1.  Ensure your PR has a clear title and description, explaining the "what" and "why" of your changes.
2.  Link to any relevant issues if applicable.
3.  The project maintainers will review your PR. Please be open to feedback and be prepared to make changes.
