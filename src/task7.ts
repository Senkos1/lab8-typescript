function chunkArray<T>(items: readonly T[], chunkSize: number): T[][] {
  if (!Number.isSafeInteger(chunkSize) || chunkSize < 1) {
    throw new RangeError('Размер блока должен быть положительным целым числом')
  }
  const chunks: T[][] = []
  for (let start = 0; start < items.length; start += chunkSize) {
    chunks.push(items.slice(start, start + chunkSize))
  }
  return chunks
}

console.log(chunkArray(['a', 'b', 'c', 'd', 'e'], 2))
try {
  chunkArray([1], 0)
} catch (error) {
  if (error instanceof RangeError) console.log(error.message)
  else throw error
}

export {}
