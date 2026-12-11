import { promisePool, parseResponse } from 'modern-js-toolkit';

const urls = ['/api/a', '/api/b', '/api/c', '/api/d'];
const responses = await promisePool(urls, 3, (url) => fetch(url));
const records = await Promise.all(responses.map(parseResponse));
console.log(records.length);
