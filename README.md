# tyCore

A comprehensive TypeScript concepts demonstration project.

## Overview

This project contains TypeScript files that demonstrate various concepts and features of the TypeScript language, organized by topic.

## Structure

- `src/basic-types.ts` - Basic TypeScript types (string, number, boolean, etc.)
- `src/interfaces.ts` - Interface definitions and usage
- `src/classes.ts` - Class definitions, inheritance, and access modifiers
- `src/functions.ts` - Function types, parameters, and overloads
- `src/generics.ts` - Generic types and constraints
- `src/advanced-types.ts` - Union types, intersection types, mapped types, etc.
- `src/enums.ts` - Enum definitions and usage
- `src/decorators.ts` - Class, method, and property decorators
- `src/type-assertions-guards.ts` - Type assertions and type guards
- `src/async-await.ts` - Promises, async/await, and error handling
- `src/modules.ts` - Module exports and imports
- `src/index.ts` - Main entry point that imports all concepts

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the project:
   ```bash
   npm run build
   ```

## Running Individual Concepts

Since all concepts are in separate files to avoid naming conflicts, you can run individual files to see specific demonstrations:

```bash
npx ts-node src/basic-types.ts
npx ts-node src/interfaces.ts
npx ts-node src/classes.ts
# ... and so on for each file
```

Or run the main index file to see the list of available concepts:

```bash
npm start
```

## Concepts Covered

- Basic Types
- Interfaces
- Classes and Inheritance
- Functions
- Generics
- Advanced Types (Union, Intersection, Mapped, Conditional)
- Enums
- Decorators
- Type Assertions and Guards
- Async/Await and Promises
- Modules and Imports

Each file contains examples and console.log statements to demonstrate the concepts in action.
