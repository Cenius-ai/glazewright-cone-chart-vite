// Seeded test tiles fired in the studio's last two kiln loads. Each tile
// records the atmosphere it was fired in, the glaze colour it broke to, and
// the defects it came out with.

export const testTiles = [
  {
    id: 'oatmeal-speckle',
    title: 'Oatmeal Speckle',
    atmosphere: 'oxidation',
    colorHex: '#c9a86a',
    defectTags: ['Pinholing'],
  },
  {
    id: 'chalk-white',
    title: 'Chalk White',
    atmosphere: 'oxidation',
    colorHex: '#e2dccf',
    defectTags: ['Crawling'],
  },
  {
    id: 'copper-matte',
    title: 'Copper Matte',
    atmosphere: 'oxidation',
    colorHex: '#7e8c6a',
    defectTags: ['Pinholing', 'Blistering'],
  },
  {
    id: 'thin-tenmoku',
    title: 'Thin Tenmoku',
    atmosphere: 'oxidation',
    colorHex: '#8f5233',
    defectTags: ['Crazing'],
  },
  {
    id: 'celadon-pool',
    title: 'Celadon Pool',
    atmosphere: 'reduction',
    colorHex: '#9fb6a8',
    defectTags: ['Crazing', 'Pinholing'],
  },
  {
    id: 'chun-blue',
    title: 'Chun Blue',
    atmosphere: 'reduction',
    colorHex: '#6b86a8',
    defectTags: ['Crawling'],
  },
  {
    id: 'shino-blush',
    title: 'Shino Blush',
    atmosphere: 'reduction',
    colorHex: '#d59a86',
    defectTags: ['Pinholing', 'Crawling'],
  },
  {
    id: 'iron-rust',
    title: 'Iron Rust',
    atmosphere: 'reduction',
    colorHex: '#5c3b2e',
    defectTags: ['Crawling'],
  },
];
