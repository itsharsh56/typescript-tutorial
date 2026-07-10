# TypeScript Learning Projects

A collection of TypeScript practice modules, browser examples, and small app-style exercises. The repository also includes a notes file for quick theory revision and reference.

## Project Structure

```text
.
|-- 1/                  TypeScript basics module 1
|-- 2/                  TypeScript basics module 2
|-- 3/                  TypeScript basics module 3
|-- 4/                  TypeScript basics module 4
|-- 5/                  TypeScript basics module 5
|-- 6/                  TypeScript basics module 6
|-- 7/                  TypeScript basics module 7
|-- 8/                  Browser app example (`app.ts`, `index.html`)
|-- 9/                  Payment module example (`app.ts`, `payment.ts`)
|-- 10/                 Main app example (`app.ts`, `index.html`)
|-- TypeScriptNotes.md  TypeScript notes and learning reference
|-- README.md
`-- tsconfig.json       TypeScript compiler configuration

```

## What Each Module Contains

Most folders include a mix of:

- `.ts` files for TypeScript source code
- `.js` files for compiled JavaScript output
- `.d.ts` files for generated type declarations
- `.js.map` files for JavaScript source maps
- `.d.ts.map` files for declaration maps
- `.html` files for browser-based examples where applicable

## Prerequisites

- Node.js
- TypeScript (`npm install -g typescript`)

## Getting Started

1. Clone the repository.
2. Open the project in your editor.
3. Compile the TypeScript files:

```bash
tsc
```

To recompile automatically while you work:

```bash
tsc --watch
```

## Running the Examples

For browser-based examples:

1. Open an `.html` file such as `8/index.html` or `10/index.html`.
2. Check the browser console for output.

For Node.js-based examples:

```bash
node 9/payment.js
```

## Module Overview

- `1` to `7`: TypeScript concept practice modules
- `8`: Application example for browser usage
- `9`: Payment-related example with multiple TypeScript files
- `10`: Main application example
- `TypeScriptNotes.md`: Notes covering TypeScript basics and concepts

## TypeScript Configuration

The project uses `tsconfig.json` with these key settings:

- `module: "nodenext"`
- `target: "esnext"`
- `strict: true`
- `sourceMap: true`
- `declaration: true`
- `declarationMap: true`
- `verbatimModuleSyntax: true`

## Technologies Used

- TypeScript
- HTML
- Node.js


## Notes

This repository is meant for learning and practice. Each folder focuses on different TypeScript concepts, and `TypeScriptNotes.md` can be used as a supporting study resource.
