import { describe, it, expect } from 'vitest';
import { parseLLMJson } from '../../src/ai/parseLLMJson.js';
const fence = String.fromCharCode(96).repeat(3);
describe('parseLLMJson', () => {
  it('parses fenced JSON with single quotes and trailing commas', () =>
    expect(parseLLMJson(fence + "json\n{'ok': true,}\n" + fence)).toEqual({ ok: true }));
  it('extracts an object from surrounding model text', () =>
    expect(parseLLMJson('Result: {"count": 2} done')).toEqual({ count: 2 }));
  it('rejects malformed output', () =>
    expect(() => parseLLMJson('{broken')).toThrow('unable to parse JSON'));
});
