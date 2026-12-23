
# React List Manager

A simple and interactive List Manager built using React, TypeScript, and CSS. Users can add items to a list, view them dynamically, and remove individual items with a click.

## Features

- Add new items to the list.
- Remove individual items using the cancel button.
- Dynamic UI updates using React useState.
- Controlled input handling.
- Immutable state updates using JavaScript filter().
- Clean and responsive UI design.

## Tech Stack

- React
- TypeScript
- JavaScript (ES6+)
- CSS

## Concepts Covered

- React useState Hook
- Event Handling
- Controlled Components
- Array map() and filter() methods
- Immutable State Management
- Conditional Rendering

## Getting Started

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project:

```bash
cd react-typescript-list-manager
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Purpose

This project demonstrates fundamental React concepts through a simple list management application and serves as a beginner-friendly React practice project.




# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
