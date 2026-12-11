# Suggested commit sequence

This is a staged plan, not a record of commits already made. Run each command from this repository directory.

1. **set up package and project tooling**

   `git add package.json package-lock.json LICENSE .gitignore .editorconfig .prettierrc.json eslint.config.js CONTRIBUTING.md CHANGELOG.md .github/workflows/ci.yml .github/ISSUE_TEMPLATE/bug_report.yml .github/ISSUE_TEMPLATE/feature_request.yml GIT_WORKFLOW.md`

2. **write the package readme**

   `git add README.md`

3. **add parseLLMJson**

   `git add src/ai/parseLLMJson.js src/ai/parseLLMJson.d.ts tests/ai/parseLLMJson.test.js`

4. **add streamSSE**

   `git add src/ai/streamSSE.js src/ai/streamSSE.d.ts tests/ai/streamSSE.test.js`

5. **add truncateToTokens**

   `git add src/ai/truncateToTokens.js src/ai/truncateToTokens.d.ts tests/ai/truncateToTokens.test.js`

6. **add retryOn429**

   `git add src/ai/retryOn429.js src/ai/retryOn429.d.ts tests/ai/retryOn429.test.js`

7. **add promptTemplate**

   `git add src/ai/promptTemplate.js src/ai/promptTemplate.d.ts tests/ai/promptTemplate.test.js`

8. **add estimateCost**

   `git add src/ai/estimateCost.js src/ai/estimateCost.d.ts tests/ai/estimateCost.test.js`

9. **add chunkText**

   `git add src/ai/chunkText.js src/ai/chunkText.d.ts tests/ai/chunkText.test.js`

10. **add sleep and timeout helpers**

`git add src/async/sleep.js src/async/sleep.d.ts tests/async/sleep.test.js src/async/timeout.js src/async/timeout.d.ts tests/async/timeout.test.js`

11. **add retry with jitter**

`git add src/async/retry.js src/async/retry.d.ts tests/async/retry.test.js`

12. **add promise pool and abortable tasks**

`git add src/async/promisePool.js src/async/promisePool.d.ts tests/async/promisePool.test.js src/async/abortable.js src/async/abortable.d.ts tests/async/abortable.test.js src/async/raceWithSignal.js src/async/raceWithSignal.d.ts tests/async/raceWithSignal.test.js`

13. **add the task queue**

`git add src/async/queue.js src/async/queue.d.ts tests/async/queue.test.js`

14. **add memoize caching**

`git add src/cache/memoize.js src/cache/memoize.d.ts tests/cache/memoize.test.js`

15. **add ttl and lru caches**

`git add src/cache/ttlCache.js src/cache/ttlCache.d.ts tests/cache/ttlCache.test.js src/cache/lruCache.js src/cache/lruCache.d.ts tests/cache/lruCache.test.js`

16. **deduplicate in-flight calls**

`git add src/cache/cacheAsync.js src/cache/cacheAsync.d.ts tests/cache/cacheAsync.test.js`

17. **add retry backoff**

`git add src/resilience/backoff.js src/resilience/backoff.d.ts tests/resilience/backoff.test.js`

18. **add the circuit breaker**

`git add src/resilience/circuitBreaker.js src/resilience/circuitBreaker.d.ts tests/resilience/circuitBreaker.test.js`

19. **add the rate limiter**

`git add src/resilience/rateLimiter.js src/resilience/rateLimiter.d.ts tests/resilience/rateLimiter.test.js`

20. **add debounce and throttle**

`git add src/resilience/debounce.js src/resilience/debounce.d.ts tests/resilience/debounce.test.js src/resilience/throttle.js src/resilience/throttle.d.ts tests/resilience/throttle.test.js`

21. **add schema validation**

`git add src/validate/schema.js src/validate/schema.d.ts tests/validate/schema.test.js`

22. **validate environment and coercion**

`git add src/validate/assertEnv.js src/validate/assertEnv.d.ts tests/validate/assertEnv.test.js src/validate/coerce.js src/validate/coerce.d.ts tests/validate/coerce.test.js`

23. **add email and url checks**

`git add src/validate/isEmail.js src/validate/isEmail.d.ts tests/validate/isEmail.test.js src/validate/isURL.js src/validate/isURL.d.ts tests/validate/isURL.test.js`

24. **clone and merge objects**

`git add src/object/deepClone.js src/object/deepClone.d.ts tests/object/deepClone.test.js src/object/deepMerge.js src/object/deepMerge.d.ts tests/object/deepMerge.test.js`

25. **add nested object helpers**

`git add src/object/pick.js src/object/pick.d.ts tests/object/pick.test.js src/object/omit.js src/object/omit.d.ts tests/object/omit.test.js src/object/get.js src/object/get.d.ts tests/object/get.test.js src/object/set.js src/object/set.d.ts tests/object/set.test.js`

26. **compare nested values**

`git add src/object/isEqual.js src/object/isEqual.d.ts tests/object/isEqual.test.js`

27. **add core array helpers**

`git add src/array/chunk.js src/array/chunk.d.ts tests/array/chunk.test.js src/array/groupBy.js src/array/groupBy.d.ts tests/array/groupBy.test.js src/array/unique.js src/array/unique.d.ts tests/array/unique.test.js`

28. **sort zip and paginate arrays**

`git add src/array/sortBy.js src/array/sortBy.d.ts tests/array/sortBy.test.js src/array/zip.js src/array/zip.d.ts tests/array/zip.test.js src/array/paginate.js src/array/paginate.d.ts tests/array/paginate.test.js`

29. **add string formatting helpers**

`git add src/string/slugify.js src/string/slugify.d.ts tests/string/slugify.test.js src/string/truncate.js src/string/truncate.d.ts tests/string/truncate.test.js src/string/camelCase.js src/string/camelCase.d.ts tests/string/camelCase.test.js`

30. **mask and redact secrets**

`git add src/string/maskSecret.js src/string/maskSecret.d.ts tests/string/maskSecret.test.js src/string/redact.js src/string/redact.d.ts tests/string/redact.test.js`

31. **add fetch and response helpers**

`git add src/http/fetchWithRetry.js src/http/fetchWithRetry.d.ts tests/http/fetchWithRetry.test.js src/http/createApiClient.js src/http/createApiClient.d.ts tests/http/createApiClient.test.js src/http/parseResponse.js src/http/parseResponse.d.ts tests/http/parseResponse.test.js`

32. **build query strings**

`git add src/http/buildQuery.js src/http/buildQuery.d.ts tests/http/buildQuery.test.js`

33. **add the event emitter**

`git add src/realtime/eventEmitter.js src/realtime/eventEmitter.d.ts tests/realtime/eventEmitter.test.js`

34. **add pubsub topics**

`git add src/realtime/pubsub.js src/realtime/pubsub.d.ts tests/realtime/pubsub.test.js`

35. **reconnect websocket clients**

`git add src/realtime/wsReconnect.js src/realtime/wsReconnect.d.ts tests/realtime/wsReconnect.test.js`

36. **redact structured logs**

`git add src/logger/safeLogger.js src/logger/safeLogger.d.ts tests/logger/safeLogger.test.js`

37. **add browser dom helpers**

`git add src/dom/copyToClipboard.js src/dom/copyToClipboard.d.ts tests/dom/copyToClipboard.test.js src/dom/onClickOutside.js src/dom/onClickOutside.d.ts tests/dom/onClickOutside.test.js src/dom/isInViewport.js src/dom/isInViewport.d.ts tests/dom/isInViewport.test.js`

38. **add safe storage and cookie helpers**

`git add src/storage/safeLocalStorage.js src/storage/safeLocalStorage.d.ts tests/storage/safeLocalStorage.test.js src/storage/getCookie.js src/storage/getCookie.d.ts tests/storage/getCookie.test.js src/storage/setCookie.js src/storage/setCookie.d.ts tests/storage/setCookie.test.js src/storage/removeCookie.js src/storage/removeCookie.d.ts tests/storage/removeCookie.test.js`

39. **document categories and add examples**

`git add docs/ai.md docs/async.md docs/cache.md docs/resilience.md docs/validate.md docs/object.md docs/array.md docs/string.md docs/http.md docs/realtime.md docs/logger.md docs/dom.md docs/storage.md examples/stream-llm-response.js examples/retry-429.js examples/parallel-limited-requests.js examples/repair-llm-json.js examples/validate-env.js examples/cache-api-calls.js`

40. **export category and package entry points**

`git add src/async/index.js src/async/index.d.ts src/array/index.js src/array/index.d.ts src/object/index.js src/object/index.d.ts src/string/index.js src/string/index.d.ts src/cache/index.js src/cache/index.d.ts src/resilience/index.js src/resilience/index.d.ts src/validate/index.js src/validate/index.d.ts src/http/index.js src/http/index.d.ts src/dom/index.js src/dom/index.d.ts src/storage/index.js src/storage/index.d.ts src/ai/index.js src/ai/index.d.ts src/realtime/index.js src/realtime/index.d.ts src/logger/index.js src/logger/index.d.ts src/index.js src/index.d.ts`

After the 40 commits, create an empty GitHub repository, add it as `origin`, and push `main`. Use `npm pack --dry-run` before publishing with npm.
