// Seeded glaze recipes. Percentages are batch percentages (they always sum to
// 100); gram amounts are derived from the shared batch weight at render time.

export const glazeRecipes = [
  {
    id: 'iron-tenmoku',
    name: 'Iron Tenmoku',
    cone: '10',
    atmosphere: 'reduction',
    notes:
      'Breaks to a rust-red rim where the glaze thins over a dark iron pool. Apply evenly on vertical rims or it crawls.',
    ingredients: [
      { material: 'Custer Feldspar', percent: 60 },
      { material: 'Silica (325 mesh)', percent: 20 },
      { material: 'Whiting', percent: 10 },
      { material: 'Red Iron Oxide', percent: 10 },
    ],
  },
  {
    id: 'satin-white',
    name: 'Satin White',
    cone: '6',
    atmosphere: 'oxidation',
    notes:
      'A forgiving liner glaze. Whiting and zinc give the satin hand; screen the batch through 80 mesh before dipping.',
    ingredients: [
      { material: 'Ferro Frit 3134', percent: 25 },
      { material: 'EPK Kaolin', percent: 20 },
      { material: 'Silica (325 mesh)', percent: 25 },
      { material: 'Whiting', percent: 20 },
      { material: 'Zinc Oxide', percent: 5 },
      { material: 'Titanium Dioxide', percent: 5 },
    ],
  },
  {
    id: 'celadon-green',
    name: 'Celadon Green',
    cone: '9',
    atmosphere: 'reduction',
    notes:
      'One percent iron is the whole colour. Needs a slow cool through 900 °C to pool in carved lines without pinholing.',
    ingredients: [
      { material: 'Custer Feldspar', percent: 39 },
      { material: 'Silica (325 mesh)', percent: 30 },
      { material: 'Whiting', percent: 20 },
      { material: 'EPK Kaolin', percent: 10 },
      { material: 'Red Iron Oxide', percent: 1 },
    ],
  },
  {
    id: 'speckled-oatmeal',
    name: 'Speckled Oatmeal',
    cone: '6',
    atmosphere: 'oxidation',
    notes:
      'Rutile breaks the oatmeal ground with warm speckles. Long soak at the top of the firing to let the pinholes close.',
    ingredients: [
      { material: 'Potash Feldspar', percent: 30 },
      { material: 'Silica (325 mesh)', percent: 25 },
      { material: 'Ferro Frit 3134', percent: 20 },
      { material: 'Whiting', percent: 15 },
      { material: 'EPK Kaolin', percent: 7.5 },
      { material: 'Rutile', percent: 2.5 },
    ],
  },
];

export const atmospheres = {
  oxidation: 'Oxidation',
  reduction: 'Reduction',
};
