# Unit testing intro

## CI Status

[![CI](https://github.com/lostmart/test-test-erase/actions/workflows/ci.yml/badge.svg)](https://github.com/lostmart/test-test-erase/actions/workflows/ci.yml)

## Project Structure

```
intro/
├── src/
│   ├── index.ts          # Source code
│   └── assets/
│       └── error-messages.ts
├── tests/
│   └── index.test.ts     # Test suite
├── tsconfig.json
└── package.json
```

Vitest runs the tests with `npm test`. Run `npm run typecheck` to check the
source and tests with TypeScript.
