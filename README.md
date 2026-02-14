# TypeScript Learning Projects

A collection of TypeScript practice projects and exercises covering various concepts and implementations.

## Project Structure

```
├── 1/              # TypeScript basics module 1
├── 2/              # TypeScript basics module 2
├── 3/              # TypeScript basics module 3
├── 4/              # TypeScript basics module 4
├── 5/              # TypeScript basics module 5
├── 6/              # TypeScript basics module 6
├── 7/              # TypeScript basics module 7
├── 8/              # Application example with TypeScript
├── 9/              # Payment module with TypeScript
├── 10/             # Main application entry point
└── tsconfig.json   # TypeScript configuration
```

## Features

Each folder contains:
- **`.ts` files** - TypeScript source code
- **`.js` files** - Compiled JavaScript output
- **`.d.ts` files** - TypeScript declaration files
- **`.html` files** - HTML files for running examples in the browser

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- TypeScript (`npm install -g typescript`)

### Installation

1. Clone this repository
2. Install dependencies (if any package.json exists):
   ```bash
   npm install
   ```

### Compilation

Compile all TypeScript files:
```bash
tsc
```

Compile in watch mode (auto-recompile on changes):
```bash
tsc --watch
```

## Module Descriptions

- **Modules 1-7** - Individual TypeScript learning modules
- **Module 8** - Application example with TypeScript
- **Module 9** - Payment processing module with utility functions
- **Module 10** - Main application file

## Configuration Notes

The `tsconfig.json` is configured for this project. Key settings:
- **verbatimModuleSyntax**: Controls how module syntax is handled
  - If using CommonJS: Use `module.exports` instead of ES6 `export`
  - If using ES modules: Set `"module": "esnext"` in tsconfig.json and use ES6 syntax

## Usage

To run examples in the browser:
1. Open any `.html` file in your browser (found in respective folders)
2. Check the browser console for output

To run in Node.js:
```bash
node {folder}/{filename}.js
```

Example:
```bash
node 9/payment.js
```

## Technologies Used

- TypeScript
- HTML5
- Node.js

## License

MIT

## Notes

This is a learning/practice repository for TypeScript development. Each module demonstrates different TypeScript concepts and patterns.
