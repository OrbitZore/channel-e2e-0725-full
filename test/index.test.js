import assert from 'node:assert';
import { slugify, capitalize, wordCount } from '../src/index.js';

assert.strictEqual(slugify('Hello, World!'), 'hello-world');
assert.strictEqual(slugify('  Qwen  Code  '), 'qwen-code');
assert.strictEqual(capitalize('ORBIT'), 'Orbit');
assert.strictEqual(wordCount('a b c'), 3);
assert.strictEqual(wordCount('   '), 0);

console.log('all tests passed');
