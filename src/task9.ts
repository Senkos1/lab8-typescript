type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T

function deepFreeze<T>(obj: T): DeepReadonly<T> {
  const seen = new WeakSet<object>()

  function visit(value: unknown): void {
    if (value === null || typeof value !== 'object' || seen.has(value)) return
    seen.add(value)
    for (const key of Reflect.ownKeys(value)) {
      const descriptor = Object.getOwnPropertyDescriptor(value, key)
      if (descriptor && 'value' in descriptor) visit(descriptor.value)
    }
    Object.freeze(value)
  }

  visit(obj)
  return obj as DeepReadonly<T>
}

const data = deepFreeze({ user: { tags: ['vue', 'ts'] }, todos: [{ title: 'Сдать работу' }] })
console.log(data, Object.isFrozen(data.user.tags), Object.isFrozen(data.todos[0]))

export {}
