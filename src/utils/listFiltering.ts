export function filterList<T>(
  items: T[],
  query: string,
  getSearchText: (item: T) => string,
): T[] {
  const search = query.trim().toLowerCase()

  if (!search) {
    return items
  }

  return items.filter((item) =>
    getSearchText(item).toLowerCase().includes(search),
  )
}