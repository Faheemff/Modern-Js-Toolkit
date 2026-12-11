# modern-js-toolkit

Dependency-free JavaScript helpers for model APIs, asynchronous work, and everyday app code.

[![npm version](https://img.shields.io/npm/v/modern-js-toolkit)](https://www.npmjs.com/package/modern-js-toolkit) [![CI workflow](https://img.shields.io/badge/CI-workflow%20included-blue)](./.github/workflows/ci.yml) [![license](https://img.shields.io/npm/l/modern-js-toolkit)](./LICENSE) [![minified size](https://img.shields.io/bundlephobia/minzip/modern-js-toolkit)](https://bundlephobia.com/package/modern-js-toolkit)

## Why this exists

API-heavy projects keep collecting small pieces of retry, parsing, and validation code. The same work shows up around model output, streaming responses, and secrets in logs. This package keeps those helpers in one place with tests and clear edge-case behavior. Pricing remains an input so callers can use current rates for their provider.

## Install

```sh
npm install modern-js-toolkit
```

The package is ESM. Import only the helpers you need:

```js
import { parseLLMJson, retryOn429 } from 'modern-js-toolkit';

const data = parseLLMJson(modelText);
const response = await retryOn429(() => fetch('/api'), { retries: 3 });
```

CommonJS files can use Node's dynamic import:

```js
async function main() {
  const { parseLLMJson } = await import('modern-js-toolkit');
  console.log(parseLLMJson('{"ok": true}'));
}

main();
```

Category imports are available too, such as `modern-js-toolkit/ai/streamSSE`.

## Before and after

### Parse model output

```js
// Before
const parsedDirectly = JSON.parse(modelText);

// After
const parsedWithRepair = parseLLMJson(modelText);
```

### Retry a rate-limited request

```js
// Before
let response = await fetch(url);
if (response.status === 429) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  response = await fetch(url);
}

// After
const responseWithRetry = await retryOn429(() => fetch(url), { retries: 3 });
```

### Read server-sent events

```js
// Before: reading the whole body waits until the stream ends.
const body = await response.text();

// After
for await (const event of streamSSE(response, { signal })) {
  handle(event.data);
}
```

### Limit parallel requests

```js
// Before: starts every request at once.
const allAtOnce = await Promise.all(urls.map((url) => fetch(url)));

// After
const limitedResponses = await promisePool(urls, 4, (url) => fetch(url));
```

### Redact log values

```js
// Before
console.error('request failed', request);

// After
safeLogger().error('request failed', request);
```

### Deduplicate simultaneous calls

```js
// Before: two callers start two identical requests.
const loadUserDirectly = (id) => fetchUser(id);

// After
const loadUserDeduplicated = cacheAsync((id) => fetchUser(id));
```

### Retry transient failures

```js
// Before
const singleAttempt = await load();

// After
const retriedResult = await retry(() => load(), { retries: 2 });
```

### Clone nested data

```js
// Before: a shallow copy still shares nested objects.
const shallowCopy = { ...config };

// After
const deepCopy = deepClone(config);
```

## Utilities

### ai

| Function                                         | Description                                                 |
| ------------------------------------------------ | ----------------------------------------------------------- |
| [parseLLMJson](./src/ai/parseLLMJson.js)         | Parse fenced or lightly malformed JSON returned by a model. |
| [streamSSE](./src/ai/streamSSE.js)               | Read events from a fetch response as they arrive.           |
| [truncateToTokens](./src/ai/truncateToTokens.js) | Trim text to an approximate token budget.                   |
| [retryOn429](./src/ai/retryOn429.js)             | Retry rate-limited requests using Retry-After.              |
| [promptTemplate](./src/ai/promptTemplate.js)     | Fill named placeholders in a prompt.                        |
| [estimateCost](./src/ai/estimateCost.js)         | Estimate cost from caller-supplied token rates.             |
| [chunkText](./src/ai/chunkText.js)               | Split long text into size-limited chunks.                   |

### async

| Function                                        | Description                                              |
| ----------------------------------------------- | -------------------------------------------------------- |
| [sleep](./src/async/sleep.js)                   | Wait for a duration and support cancellation.            |
| [timeout](./src/async/timeout.js)               | Reject an operation after a time limit.                  |
| [promisePool](./src/async/promisePool.js)       | Map items with a concurrency limit.                      |
| [retry](./src/async/retry.js)                   | Retry an async task with exponential backoff and jitter. |
| [abortable](./src/async/abortable.js)           | Run a task with cancellation support.                    |
| [raceWithSignal](./src/async/raceWithSignal.js) | Race a promise against an AbortSignal.                   |
| [queue](./src/async/queue.js)                   | Run queued tasks with bounded concurrency.               |

### cache

| Function                                | Description                                          |
| --------------------------------------- | ---------------------------------------------------- |
| [memoize](./src/cache/memoize.js)       | Cache results by argument identity.                  |
| [ttlCache](./src/cache/ttlCache.js)     | Expire values after a time to live.                  |
| [lruCache](./src/cache/lruCache.js)     | Evict the least recently used value at capacity.     |
| [cacheAsync](./src/cache/cacheAsync.js) | Share work while matching async calls are in flight. |

### resilience

| Function                                             | Description                                       |
| ---------------------------------------------------- | ------------------------------------------------- |
| [debounce](./src/resilience/debounce.js)             | Wait until calls stop before running a callback.  |
| [throttle](./src/resilience/throttle.js)             | Limit how often a callback runs.                  |
| [backoff](./src/resilience/backoff.js)               | Calculate a capped exponential delay with jitter. |
| [circuitBreaker](./src/resilience/circuitBreaker.js) | Pause calls after repeated dependency failures.   |
| [rateLimiter](./src/resilience/rateLimiter.js)       | Enforce a rolling request limit.                  |

### validate

| Function                                 | Description                                         |
| ---------------------------------------- | --------------------------------------------------- |
| [isEmail](./src/validate/isEmail.js)     | Check a basic email address shape.                  |
| [isURL](./src/validate/isURL.js)         | Check for an absolute HTTP or HTTPS URL.            |
| [schema](./src/validate/schema.js)       | Validate required fields against simple type rules. |
| [assertEnv](./src/validate/assertEnv.js) | Require a non-empty environment variable.           |
| [coerce](./src/validate/coerce.js)       | Convert common values to supported runtime types.   |

### object

| Function                               | Description                                      |
| -------------------------------------- | ------------------------------------------------ |
| [deepClone](./src/object/deepClone.js) | Clone nested objects and common built-in values. |
| [deepMerge](./src/object/deepMerge.js) | Merge nested plain objects safely.               |
| [pick](./src/object/pick.js)           | Copy selected own properties.                    |
| [omit](./src/object/omit.js)           | Copy an object without selected properties.      |
| [get](./src/object/get.js)             | Read a nested value by path.                     |
| [set](./src/object/set.js)             | Set a nested value in place.                     |
| [isEqual](./src/object/isEqual.js)     | Compare nested values.                           |

### array

| Function                            | Description                                |
| ----------------------------------- | ------------------------------------------ |
| [chunk](./src/array/chunk.js)       | Split an array into fixed-size groups.     |
| [groupBy](./src/array/groupBy.js)   | Group items by property or selector.       |
| [unique](./src/array/unique.js)     | Keep the first item for each selected key. |
| [sortBy](./src/array/sortBy.js)     | Sort a copy by property or selector.       |
| [zip](./src/array/zip.js)           | Combine arrays by matching indexes.        |
| [paginate](./src/array/paginate.js) | Return a page and pagination metadata.     |

### string

| Function                                 | Description                                      |
| ---------------------------------------- | ------------------------------------------------ |
| [slugify](./src/string/slugify.js)       | Convert text to a URL-friendly slug.             |
| [truncate](./src/string/truncate.js)     | Shorten text to a maximum length.                |
| [camelCase](./src/string/camelCase.js)   | Convert words to camel case.                     |
| [maskSecret](./src/string/maskSecret.js) | Keep selected edges visible and mask the middle. |
| [redact](./src/string/redact.js)         | Redact credential-like keys and token strings.   |

### http

| Function                                         | Description                                   |
| ------------------------------------------------ | --------------------------------------------- |
| [fetchWithRetry](./src/http/fetchWithRetry.js)   | Retry network and server failures from fetch. |
| [createApiClient](./src/http/createApiClient.js) | Create a small JSON API client.               |
| [parseResponse](./src/http/parseResponse.js)     | Parse a response and report HTTP errors.      |
| [buildQuery](./src/http/buildQuery.js)           | Encode parameters as a query string.          |

### realtime

| Function                                       | Description                                              |
| ---------------------------------------------- | -------------------------------------------------------- |
| [eventEmitter](./src/realtime/eventEmitter.js) | Create a small event emitter with unsubscribe functions. |
| [pubsub](./src/realtime/pubsub.js)             | Publish values to subscribers by topic.                  |
| [wsReconnect](./src/realtime/wsReconnect.js)   | Reconnect a WebSocket with capped backoff.               |

### logger

| Function                                 | Description                                 |
| ---------------------------------------- | ------------------------------------------- |
| [safeLogger](./src/logger/safeLogger.js) | Redact secrets before forwarding log calls. |

### dom

| Function                                        | Description                                     |
| ----------------------------------------------- | ----------------------------------------------- |
| [copyToClipboard](./src/dom/copyToClipboard.js) | Copy text through the browser clipboard.        |
| [onClickOutside](./src/dom/onClickOutside.js)   | Listen for pointer events outside an element.   |
| [isInViewport](./src/dom/isInViewport.js)       | Check whether an element overlaps the viewport. |

### storage

| Function                                              | Description                                   |
| ----------------------------------------------------- | --------------------------------------------- |
| [safeLocalStorage](./src/storage/safeLocalStorage.js) | Wrap storage reads and writes with fallbacks. |
| [getCookie](./src/storage/getCookie.js)               | Read a cookie value.                          |
| [setCookie](./src/storage/setCookie.js)               | Write a cookie with common attributes.        |
| [removeCookie](./src/storage/removeCookie.js)         | Expire a cookie.                              |

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). New helpers should include a declaration, a focused test, and a short example.

## License

[MIT](./LICENSE)
<<<<<<< HEAD
=======
