# Avoid Regular Expressions

> **ALWAYS ACTIVE**: Applies to all code written or refactored inside `erikets-blog`.

## Core Rule

Avoid using regular expressions (`RegExp`, `/pattern/`, `new RegExp(...)`) unless there is genuinely no clean, native, or maintainable alternative.

## Why

- Regular expressions are harder to read, review, and maintain than explicit string or parser logic.
- Subtle edge cases and malformed inputs are easy to miss.
- Poorly bounded patterns can introduce catastrophic backtracking (ReDoS).

## Preferred Alternatives (TypeScript / JavaScript)

Reach for built-in APIs and explicit helpers first:

- **Substring checks:** `includes()`, `startsWith()`, `endsWith()`, `indexOf()`
- **Splitting, trimming, and replacing:** `split()`, `replace()`, `replaceAll()`, `trim()`, `trimStart()`, `trimEnd()`, `slice()`
- **URLs and query parameters:** `new URL()`, `URLSearchParams`
- **Dates and numbers:** `Date`, `Intl.*`, `Number()`, `Number.isFinite()`
- **Structured formats:** native parsers or dedicated libraries (`JSON.parse`, `gray-matter`, schema validators, AST utilities)
- **Character or token checks:** small named helper functions or `Set` lookups

## Last-Resort Exception

Only introduce a regular expression when no native API, dedicated parser, or readable string logic can reasonably solve the task (for example, a framework-mandated route matcher such as Next.js `config.matcher`).

When regex is unavoidable:

1. Keep the pattern minimal and linear-time (no nested quantifiers or ambiguous backtracking).
2. Extract it into a descriptive named constant with a brief comment explaining why regex is necessary and what it matches.
3. Add colocated unit tests covering normal and edge-case inputs.
