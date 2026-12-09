type Input =
  | { kind: 'number'; value: number }
  | { kind: 'string'; value: string }
  | { kind: 'date'; value: Date }

function assertNever(value: never): never {
  throw new TypeError(`Неизвестный тип: ${String(value)}`)
}

function formatInput(value: number): string
function formatInput(value: string): string
function formatInput(value: Date): string
function formatInput(value: number | string | Date): string {
  const input: Input = typeof value === 'number'
    ? { kind: 'number', value }
    : typeof value === 'string'
      ? { kind: 'string', value }
      : { kind: 'date', value }

  switch (input.kind) {
    case 'number': return input.value.toFixed(2)
    case 'string': return input.value.trim().toUpperCase()
    case 'date': return input.value.toISOString().slice(0, 10)
    default: return assertNever(input)
  }
}

console.log(formatInput(3.5), formatInput('  TypeScript '), formatInput(new Date('2026-01-15T00:00:00Z')))

export {}
