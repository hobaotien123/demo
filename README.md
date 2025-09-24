# Turborepo + RemixJS Demo

This is a monorepo built with [Turborepo](https://turbo.build/) and [RemixJS](https://remix.run/).

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `apps/web`: a [RemixJS](https://remix.run/) application
- `packages/ui`: a React component library shared by the `web` application
- `packages/shared`: shared utilities and helper functions
- Each package/app has its own `package.json` and is 100% [TypeScript](https://www.typescriptlang.org/)

### Utilities

This Turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Turborepo](https://turbo.build/) for monorepo management

## Getting Started

### Install dependencies

```sh
npm install
```

### Build all apps and packages

```sh
npm run build
```

### Develop all apps and packages

```sh
npm run dev
```

### Lint all apps and packages

```sh
npm run lint
```

### Type check all apps and packages

```sh
npm run type-check
```

### Clean all build outputs

```sh
npm run clean
```

## Turborepo

This project uses [Turborepo](https://turbo.build/) for:

- **Build caching**: Turborepo caches build outputs and only rebuilds what has changed
- **Remote caching**: Share build caches across your team and CI/CD
- **Parallel execution**: Run tasks across multiple packages in parallel
- **Task pipelines**: Define dependencies between tasks across packages

Learn more about Turborepo at [turbo.build](https://turbo.build/).

## Remote Caching

Turborepo can use a technique known as [Remote Caching](https://turbo.build/repo/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup), then enter the following commands:

```sh
npx turbo login
npx turbo link
```
