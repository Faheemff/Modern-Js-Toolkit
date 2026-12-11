import { parseLLMJson } from 'modern-js-toolkit';

const modelReply = "Here is the result: {'ok': true,}";
const result = parseLLMJson(modelReply);
console.log(result);
