# textkit

A tiny, dependency-free text utility library used as the fixture repo for the
Qwen Code GitHub channel end-to-end test.

## API

```js
import { slugify, capitalize, wordCount } from './src/index.js';

slugify('Hello, World!');   // "hello-world"
capitalize('orbit zorex');  // "Orbit zorex"
wordCount('one two three'); // 3
```

### `slugify(input)`

Lowercases the string, replaces runs of non-alphanumeric characters with a
single hyphen, and trims leading/trailing hyphens.

### `capitalize(input)`

Uppercases the first character and lowercases the rest.

### `wordCount(input)`

Returns the number of whitespace-separated words. Empty or whitespace-only
input returns `0`.

### `truncate(input, max = 20, ellipsis = '…')`

Returns the string unchanged if it is at most `max` characters; otherwise cuts
it to `max - ellipsis.length` characters and appends the ellipsis.

## Deterministic answers (for E2E verification)

| Call                          | Result        |
| ----------------------------- | ------------- |
| `slugify('Hello, World!')`    | `hello-world` |
| `slugify('  Qwen  Code  ')`   | `qwen-code`   |
| `capitalize('ORBIT')`         | `Orbit`       |
| `wordCount('a b c')`          | `3`           |
| `wordCount('   ')`            | `0`           |
| `truncate('short', 10)`       | `short`       |
| `truncate('a very long sentence here', 10)` | `a very lo…` |
