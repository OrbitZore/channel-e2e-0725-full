import assert from 'node:assert';
import { slugify, capitalize, wordCount, truncate } from '../src/index.js';

assert.strictEqual(slugify('Hello, World!'), 'hello-world');
assert.strictEqual(slugify('  Qwen  Code  '), 'qwen-code');
assert.strictEqual(capitalize('ORBIT'), 'Orbit');
assert.strictEqual(wordCount('a b c'), 3);
assert.strictEqual(wordCount('   '), 0);
assert.strictEqual(truncate('short', 10), 'short');
assert.strictEqual(truncate('a very long sentence here', 10), 'a very lo…');

console.log('all tests passed');
