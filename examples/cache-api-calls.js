import { ttlCache, cacheAsync } from 'modern-js-toolkit';

const users = ttlCache({ ttl: 30_000 });
export const loadUser = cacheAsync(async (id) => {
  if (users.has(id)) return users.get(id);
  const response = await fetch('/api/users/' + encodeURIComponent(id));
  const user = await response.json();
  users.set(id, user);
  return user;
});
