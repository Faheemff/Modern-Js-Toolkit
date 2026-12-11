import { retryOn429 } from 'modern-js-toolkit';

const response = await retryOn429(({ signal }) => fetch('/api/models', { signal }), { retries: 4 });
console.log(response.status);
