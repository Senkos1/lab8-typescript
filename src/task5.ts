// Заданная сигнатура допускает переход между разными типами.
// Тип результата остаётся unknown до проверки в вызывающем коде.
function applyPipeline<T>(value: T, ...fns: Array<(arg: any) => any>): unknown {
  return fns.reduce<unknown>((result, step) => step(result), value)
}

const square = (number: number): number => number ** 2
const toString = (number: number): string => number.toString()
const label = (text: string): string => 'Квадрат: ' + text
const result = applyPipeline(7, square, toString, label)
if (typeof result === 'string') console.log(result)

export {}
