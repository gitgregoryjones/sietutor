import {test} from 'node:test';import assert from 'node:assert/strict';import {questions} from './questions.js';
test('five valid practice items',()=>{assert.equal(questions.length,5);for(const q of questions){assert.equal(q.options.length,4);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);assert.ok(q.explanation);}});
