// VELKARO and the GT-1 are fictional. Every figure and price below is invented.

export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const specs = [
  { value: 2.9, decimals: 1, unit: '', label: 'Seconds 0 to 100 km/h' },
  { value: 640, decimals: 0, unit: 'km', label: 'Range, one charge' },
  { value: 790, decimals: 0, unit: 'hp', label: 'Dual motor output' },
  { value: 18, decimals: 0, unit: 'min', label: '10 to 80 percent charge' },
]

export const scenes = [
  { tag: '01 · Coast', title: ['Dune', 'Road'], image: 'dunes.jpg', alt: 'GT-1 on a coastal road through the dunes',
    text: 'Adaptive air suspension reads the road ahead and settles the car before every corner.' },
  { tag: '02 · Cabin', title: ['The', 'Cabin'], image: 'interior.jpg', alt: 'GT-1 interior at night',
    text: 'One wide screen, real switches for the things you touch every day, and silence at 200 km/h.' },
  { tag: '03 · Light', title: ['One', 'Line'], image: 'light.jpg', alt: 'Close up of the GT-1 light bar',
    text: 'A single strip of light runs the full width of the nose. It is the only signature the car needs.' },
]

export interface Accent { name: string; color: string; hue: number }
export const accents: Accent[] = [
  { name: 'Magenta', color: '#ff1f6b', hue: 0 },
  { name: 'Mint', color: '#3fe0b5', hue: 190 },
  { name: 'Orange', color: '#ff7a2e', hue: 40 },
  { name: 'Ice blue', color: '#8ec5ff', hue: 250 },
]

export interface Choice { label: string; price: number }
export const batteries: Choice[] = [
  { label: 'Touring 90 kWh', price: 0 },
  { label: 'Long range 110 kWh', price: 14000 },
]
export const wheels: Choice[] = [
  { label: '20" Aero', price: 0 },
  { label: '21" Forged', price: 3500 },
]
export const basePrice = 129000

export const repo = 'https://github.com/tygovansteenpaal/velkaro-gt1'
