type UserId = string & { readonly brand: unique symbol }

function isUserId(value: unknown): value is UserId {
  return typeof value === 'string' && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value)
}

function getUserProfile(id: UserId): { id: UserId; label: string } {
  return { id, label: `Пользователь ${id.slice(0, 8)}` }
}

const input: unknown = 'a338c921-68d9-4fa9-9df5-8eed29c970aa'
if (isUserId(input)) console.log(getUserProfile(input))
console.log('Невалидный ID:', isUserId('guest'))

export {}
