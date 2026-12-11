import { assertEnv } from 'modern-js-toolkit';

const apiKey = assertEnv('MODEL_API_KEY');
export const modelConfig = { apiKey, endpoint: assertEnv('MODEL_ENDPOINT') };
