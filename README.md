# Vibe Focus  Pomodoro Timer

A gamified Pomodoro timer designed for mobile. Turn your creative work into an addictive game with streaks, points, and surprise rewards.

This project was built with Vite, React, TypeScript, and Tailwind CSS.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) (or yarn/pnpm) installed on your machine.

### Installation & Running Locally

1.  **Clone the repository:**
    ```sh
    git clone <your-repo-url>
    cd vibe-focus
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Run the development server:**
    ```sh
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) (or the URL provided in your terminal) to view it in the browser.

## Building for Production

To create a production-ready build of the app, run:

```sh
npm run build
```

This will create a `dist` directory with the optimized, static files for your app.

## Deploying to GitHub Pages

1.  **Set the correct `base` in `vite.config.ts`:**
    Open `vite.config.ts` and change the `base` property to your GitHub repository name. For example, if your repository is `https://github.com/XNtriCT/vibe-focus`, set it to:
    ```ts
    export default defineConfig({
      // ...
      base: '/vibe-focus/',
    });
    ```

2.  **Build the project:**
    ```sh
    npm run build
    ```

3.  **Deploy:**
    Push the contents of the `dist` folder to the `gh-pages` branch of your repository. You can also use a GitHub Action to automate this process.

    Your app will then be live at `https://XNtriCT.github.io/vibe-focus`.
