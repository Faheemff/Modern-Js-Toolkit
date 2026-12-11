/** Return one page and its basic pagination metadata.
 * @example paginate(items, 2, 20)
 */
export function paginate(items, page, pageSize) {
  if (!Array.isArray(items)) throw new TypeError('paginate: items must be an array');
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(pageSize) || pageSize < 1)
    throw new TypeError('paginate: page and pageSize must be positive integers');
  return {
    items: items.slice((page - 1) * pageSize, page * pageSize),
    page,
    pageSize,
    totalItems: items.length,
    totalPages: Math.ceil(items.length / pageSize),
  };
}
