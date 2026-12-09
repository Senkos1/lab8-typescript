type RGBColor = [number, number, number]
enum ColorName { Red = 'red', Green = 'green', Blue = 'blue' }

const colors: Record<ColorName, RGBColor> = {
  [ColorName.Red]: [255, 0, 0],
  [ColorName.Green]: [0, 255, 0],
  [ColorName.Blue]: [0, 0, 255]
}

function rgbToHex(rgb: RGBColor): string {
  if (rgb.some(channel => !Number.isInteger(channel) || channel < 0 || channel > 255)) {
    throw new RangeError('Канал RGB должен быть целым числом от 0 до 255')
  }
  return '#' + rgb.map(channel => channel.toString(16).padStart(2, '0')).join('')
}

function getColor(name: ColorName): { rgb: RGBColor; hex: string } {
  const rgb: RGBColor = [...colors[name]]
  return { rgb, hex: rgbToHex(rgb) }
}

console.log(getColor(ColorName.Blue))

export {}
