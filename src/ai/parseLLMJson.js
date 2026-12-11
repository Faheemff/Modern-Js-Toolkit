/** Parse common fenced and lightly malformed JSON returned by a model.
 * @example parseLLMJson("{'ok': true,}")
 */
export function parseLLMJson(input) {
  if (typeof input !== 'string') throw new TypeError('parseLLMJson: input must be a string');
  const fence = String.fromCharCode(96).repeat(3);
  let text = input.trim();
  if (text.startsWith(fence))
    text = text
      .slice(3)
      .replace(/^json\b/i, '')
      .trimStart();
  if (text.endsWith(fence)) text = text.slice(0, -3).trimEnd();
  const start = text.search(/[\[{]/);
  if (start >= 0) {
    const stack = [];
    let quote = '';
    let escaped = false;
    let end = -1;
    for (let i = start; i < text.length; i++) {
      const char = text[i];
      if (quote) {
        if (escaped) escaped = false;
        else if (char === '\\') escaped = true;
        else if (char === quote) quote = '';
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        continue;
      }
      if (char === '{' || char === '[') stack.push(char === '{' ? '}' : ']');
      else if (char === '}' || char === ']') {
        if (stack.pop() !== char) break;
        if (!stack.length) {
          end = i;
          break;
        }
      }
    }
    if (end >= start) text = text.slice(start, end + 1);
  }
  let out = '';
  let single = false;
  let double = false;
  let escaped = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (single) {
      if (escaped) {
        out += char === "'" ? "'" : '\\' + char;
        escaped = false;
      } else if (char === '\\') escaped = true;
      else if (char === "'") {
        single = false;
        out += '"';
      } else out += char === '"' ? '\\"' : char;
      continue;
    }
    if (double) {
      out += char;
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') double = false;
      continue;
    }
    if (char === '"') {
      double = true;
      out += char;
      continue;
    }
    if (char === "'") {
      single = true;
      out += '"';
      continue;
    }
    if (char === ',') {
      let next = i + 1;
      while (/\s/.test(text[next] ?? '')) next++;
      if (text[next] === '}' || text[next] === ']') continue;
    }
    out += char;
  }
  if (single) out += '"';
  try {
    return JSON.parse(out);
  } catch {
    throw new TypeError('parseLLMJson: unable to parse JSON');
  }
}
