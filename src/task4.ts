function addTag(tags: readonly string[], tag: string): string[] {
  return tags.includes(tag) ? [...tags] : [...tags, tag]
}

function removeTag(tags: readonly string[], tag: string): string[] {
  return tags.filter(entry => entry !== tag)
}

function mergeTags(first: readonly string[], second: readonly string[]): string[] {
  return [...new Set([...first, ...second])]
}

const tags = ['vue', 'css'] as const
console.log(addTag(tags, 'typescript'), removeTag(tags, 'css'), mergeTags(tags, ['css', 'vite']))
console.log('Исходные теги:', tags)

export {}
