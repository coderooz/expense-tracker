# Contributing to Expense Tracker

Thanks for taking the time to contribute! This guide covers how to set up the
project, run quality checks, and submit changes.

## Development Setup

Requirements:

- Node.js 20+ (see `.nvmrc`)
- npm (the project uses `legacy-peer-deps` — see `.npmrc`)

```bash
# Install dependencies
npm install

# Copy the environment example and fill in your Firebase values
cp .env.example .env
```

> **Note:** The app reads Firebase configuration from `EXPO_PUBLIC_FIREBASE_*`
> environment variables. Without real values, the app falls back to placeholders
> and will not be able to reach Firebase. Never commit a real `.env` file.

## Running the App

```bash
npm start          # Start the Expo development server
npm run android    # Start on Android
npm run ios        # Start on iOS
npm run web        # Start on web
```

## Quality Gates

Every contribution must pass these checks. The combined command is:

```bash
npm run check
```

This runs, in order:

```bash
npm run lint         # ESLint (flat config)
npm run format:check # Prettier formatting check
npm test             # Jest unit tests
```

Additional checks:

```bash
npm run format       # Fix formatting in place
npm run doctor       # Expo dependency/setup health check
npm run export       # Bundle for all platforms (validation)
```

## Project Structure

```
expense-tracker/
├── .github/           # CI workflows, issue/PR templates
├── .vscode/           # Editor settings and tasks
├── assets/            # Images and static assets
├── components/        # Reusable UI components
├── screens/           # App screens
├── __tests__/         # Jest tests
├── App.js             # Main app entry
├── firebase.js        # Firebase configuration (env-var driven)
└── package.json       # Dependencies and scripts
```

## Commit Conventions

We use [conventional commits](https://www.conventionalcommits.org/):

```
feat(auth): add password reset flow
fix(transactions): correct date parsing
docs(readme): update setup instructions
```

Types: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `style`, `perf`.

## Submitting Changes

1. Fork the repository (or work on a branch).
2. Make your changes and ensure `npm run check` passes.
3. Open a pull request using the provided template.
4. Ensure CI is green before requesting a review.

## Reporting Bugs

Open an issue using the **Bug Report** template. Include device/OS details,
steps to reproduce, and expected vs actual behavior.

## Code of Conduct

Please note that this project is governed by our
[Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to abide by
its terms.
