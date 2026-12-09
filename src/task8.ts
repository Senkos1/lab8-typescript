interface Repository<T> {
  create(entity: T): T
  findById(id: string): T | undefined
  update(id: string, patch: Partial<T>): T | undefined
  delete(id: string): boolean
}

class MemoryRepository<T extends { id: string }> implements Repository<T> {
  private readonly records = new Map<string, T>()

  create(entity: T): T {
    if (this.records.has(entity.id)) throw new Error('ID уже существует')
    this.records.set(entity.id, { ...entity })
    return { ...entity }
  }

  findById(id: string): T | undefined {
    const entity = this.records.get(id)
    return entity && { ...entity }
  }

  update(id: string, patch: Partial<T>): T | undefined {
    const entity = this.records.get(id)
    if (!entity) return undefined
    if (patch.id !== undefined && patch.id !== id) throw new Error('ID менять нельзя')
    const updated = { ...entity, ...patch, id }
    this.records.set(id, updated)
    return { ...updated }
  }

  delete(id: string): boolean {
    return this.records.delete(id)
  }
}

interface Book { id: string; title: string; year: number }
const books: Repository<Book> = new MemoryRepository<Book>()
books.create({ id: 'ts', title: 'TypeScript', year: 2025 })
console.log(books.update('ts', { year: 2026 }), books.findById('ts'))
console.log('Удалено:', books.delete('ts'))

export {}
