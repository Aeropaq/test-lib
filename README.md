# test-lib

Testing utilities library for test-repo.

## Installation

```bash
npm install test-lib
```

## Usage

```typescript
import { formatMessage, calculateSum } from 'test-lib';

const message = formatMessage('Hello', 'World');
console.log(message); // "Hello World"

const sum = calculateSum(1, 2, 3, 4, 5);
console.log(sum); // 15
```

## API

### `formatMessage(...parts: string[]): string`

Formats multiple string parts into a single message.

### `calculateSum(...numbers: number[]): number`

Calculates the sum of all provided numbers.

## Meta-Repo System

This library is part of a meta-repo system and includes a `.meta-manifest.json` file for dependency management.
