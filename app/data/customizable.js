// PLACEHOLDER DATA for customisable products. Shapes mirror the Prisma `Customization` and
// `customisationOptions` models (group = Customization, option = customisationOptions).
let n = 0
const option = (title, price = 0, extra = {}) => ({
  id: `opt_${++n}`, title, subtitle: '', price, colorHex: '', image: '', placeholder: '', maxLength: null, isDefault: false, isAvailable: true, ...extra
})
const group = (title, type, optionType, options, extra = {}) => ({
  id: `grp_${++n}`, title, description: '', type, optionType, isRequired: true, options, ...extra
})

// The reusable "library" an admin can pick from when building a customisable product.
export const customizationTemplates = [
  group('Embroidery pattern', ['DESIGN'], 'SELECT', [
    option('Tepchi', 0, { subtitle: 'Classic long stitch', isDefault: true }), option('Bakhiya', 300, { subtitle: 'Shadow work' }),
    option('Murri', 500, { subtitle: 'Rice-grain knots' }), option('Jaali', 800, { subtitle: 'Net-style cut work' }), option('Phanda', 600, { subtitle: 'Millet-seed knots' })
  ], { description: 'The chikankari stitch used on the garment.' }),
  group('Colour', ['COLOR'], 'SELECT', [
    option('Ivory', 0, { colorHex: '#f5f0e6', isDefault: true }), option('Powder blue', 0, { colorHex: '#b8d4e8' }), option('Peach', 0, { colorHex: '#f6c9b0' }),
    option('Mint', 0, { colorHex: '#bfe3d0' }), option('Blush', 0, { colorHex: '#f2c4ce' }), option('Lilac', 0, { colorHex: '#cdbfe3' }),
    option('Maroon', 150, { colorHex: '#7a1f2b' }), option('Black', 150, { colorHex: '#1f1f1f' })
  ]),
  group('Fabric', ['MATERIAL'], 'SELECT', [
    option('Cotton', 0, { isDefault: true }), option('Mulmul', 400), option('Georgette', 600), option('Organza', 900)
  ]),
  group('Neckline', ['DESIGN'], 'SELECT', [
    option('Round', 0, { isDefault: true }), option('V-neck', 0), option('Boat', 0), option('Collar', 100), option('Keyhole', 150)
  ]),
  group('Sleeve style', ['DESIGN'], 'SELECT', [
    option('Short', 0), option('Three-quarter', 0, { isDefault: true }), option('Full', 150), option('Bell', 250)
  ]),
  group('Kurta length', ['SIZE'], 'SELECT', [
    option('Short (32")', 0), option('Knee (38")', 0, { isDefault: true }), option('Calf (44")', 200), option('Ankle (48")', 350)
  ]),
  group('Border & trims', ['DESIGN'], 'MULTI_SELECT', [
    option('Gota patti', 450), option('Lace edging', 250), option('Piping', 100), option('Tassels', 150)
  ], { isRequired: false, description: 'Pick as many as you like.' }),
  group('Embroidery text', ['DESIGN'], 'INPUT', [
    option('Name or monogram', 250, { placeholder: 'e.g. Aarohi', maxLength: 20, subtitle: 'Stitched near the hem' })
  ], { isRequired: false }),
  group('Body measurements', ['SIZE'], 'MULTI_INPUT', [
    option('Bust', 0, { placeholder: 'inches', maxLength: 5 }), option('Waist', 0, { placeholder: 'inches', maxLength: 5 }),
    option('Hip', 0, { placeholder: 'inches', maxLength: 5 }), option('Sleeve length', 0, { placeholder: 'inches', maxLength: 5 })
  ], { description: 'Used to cut the garment to fit.' }),
  group('Standard size', ['SIZE'], 'SELECT', ['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => option(s, 0)), { isRequired: false })
]

// A fresh copy of a library group (new ids so edits don't touch the library).
export function groupFromTemplate(title) {
  const template = customizationTemplates.find((t) => t.title === title)
  if (!template) return null
  return JSON.parse(JSON.stringify({ ...template, id: `grp_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, options: template.options.map((o, i) => ({ ...o, id: `opt_${Date.now().toString(36)}${i}${Math.random().toString(36).slice(2, 4)}` })) }))
}

const pick = (titles) => titles.map((t) => groupFromTemplateStatic(t))
function groupFromTemplateStatic(title) {
  const t = customizationTemplates.find((x) => x.title === title)
  return JSON.parse(JSON.stringify(t))
}

export const kurtaCustomizations = pick(['Embroidery pattern', 'Colour', 'Fabric', 'Neckline', 'Sleeve style', 'Embroidery text', 'Body measurements'])
export const lehengaCustomizations = pick(['Colour', 'Fabric', 'Border & trims', 'Embroidery text', 'Body measurements'])
