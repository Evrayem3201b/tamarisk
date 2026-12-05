export type Tag = 'V' | 'VG' | 'GF'

export const tagLabels: Record<Tag, string> = {
  V: 'Vegetarian',
  VG: 'Vegan',
  GF: 'Gluten-free',
}

export type Item = { name: string; desc: string; price: number; tags: Tag[] }
export type Category = { id: string; title: string; blurb: string; items: Item[] }

export const categories: Category[] = [
  {
    id: 'small-plates',
    title: 'Small plates',
    blurb: 'Meant for the middle of the table, and for sharing.',
    items: [
      { name: 'Beef tartare', desc: 'Hand-cut tenderloin, capers, shallot, egg yolk, grilled sourdough.', price: 980, tags: [] },
      { name: 'Grilled halloumi', desc: 'Charred figs, thyme honey, toasted almonds.', price: 780, tags: ['V', 'GF'] },
      { name: 'Roasted beetroot', desc: 'Labneh, dukkah, mint, olive oil.', price: 720, tags: ['V', 'GF'] },
      { name: 'Bone marrow', desc: 'Roasted split bones, parsley and shallot salad, grilled bread.', price: 890, tags: [] },
      { name: 'Grilled calamari', desc: 'Red Sea squid, chili, garlic, lemon.', price: 940, tags: ['GF'] },
      { name: 'Lentil soup', desc: 'Yellow lentils, cumin, lemon, crisp onions. Served with bread.', price: 520, tags: ['VG'] },
    ],
  },
  {
    id: 'mains',
    title: 'Mains',
    blurb: 'Cooked over charcoal and rested before it reaches you.',
    items: [
      { name: 'Tenderloin, 220 g', desc: 'The leanest cut. Green peppercorn sauce on the side.', price: 2450, tags: ['GF'] },
      { name: 'Ribeye, 300 g', desc: 'Aged 28 days, well marbled. Finished with bone marrow butter.', price: 2650, tags: ['GF'] },
      { name: 'Striploin, 350 g', desc: 'A firm bite and a clean edge of fat. Béarnaise on the side.', price: 2550, tags: ['GF'] },
      { name: 'T-bone, 600 g', desc: 'Tenderloin and striploin on one bone. Roasted garlic, thyme salt.', price: 3400, tags: ['GF'] },
      { name: 'Tomahawk, 1.2 kg, for two', desc: 'Carved at the table. Please allow 40 minutes.', price: 6900, tags: ['GF'] },
      { name: 'Lamb chops', desc: 'Four chops, wild thyme, lemon, warm flatbread.', price: 2300, tags: [] },
      { name: 'Grilled sea bream', desc: 'Whole fish, charred lemon, parsley, olive oil.', price: 1950, tags: ['GF'] },
      { name: 'Mushroom and barley', desc: 'Wild mushrooms, pearl barley, aged Parmesan, thyme.', price: 1450, tags: ['V'] },
    ],
  },
  {
    id: 'sides',
    title: 'Sides',
    blurb: 'Ordered for the table.',
    items: [
      { name: 'Hand-cut potatoes', desc: 'Twice cooked, rosemary salt.', price: 380, tags: ['VG', 'GF'] },
      { name: 'Creamed spinach', desc: 'Nutmeg, a little cream, lemon zest.', price: 420, tags: ['V', 'GF'] },
      { name: 'Charred broccolini', desc: 'Garlic, chili, olive oil.', price: 400, tags: ['VG', 'GF'] },
      { name: 'Tomato and red onion', desc: 'Sumac, parsley, lemon.', price: 350, tags: ['VG', 'GF'] },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    blurb: 'Small, and not too sweet.',
    items: [
      { name: 'Basbousa', desc: 'Semolina cake, orange blossom syrup, clotted cream.', price: 520, tags: ['V'] },
      { name: 'Umm Ali', desc: 'Baked in the oven with pistachios, raisins and warm milk.', price: 540, tags: ['V'] },
      { name: 'Espresso pot de crème', desc: 'Dark chocolate, sea salt.', price: 560, tags: ['V', 'GF'] },
      { name: 'Seasonal fruit', desc: 'Whatever is best this week, with mint sugar.', price: 460, tags: ['VG', 'GF'] },
    ],
  },
  {
    id: 'drinks',
    title: 'Drinks',
    blurb: 'Plenty without alcohol, and a short list with.',
    items: [
      { name: 'Lemon and mint', desc: 'Pressed to order, lightly sweetened.', price: 220, tags: ['VG', 'GF'] },
      { name: 'Hibiscus', desc: 'Karkadé served over ice.', price: 200, tags: ['VG', 'GF'] },
      { name: 'Sparkling water, 750 ml', desc: '', price: 190, tags: ['VG', 'GF'] },
      { name: 'Turkish coffee', desc: 'Sada, mazbout or ziyada.', price: 160, tags: ['VG', 'GF'] },
      { name: 'Mint tea', desc: 'Fresh leaves, served in a pot.', price: 140, tags: ['VG', 'GF'] },
      { name: 'Stella, 330 ml', desc: 'Egyptian lager, served cold.', price: 260, tags: ['VG'] },
      { name: 'Wine by the glass', desc: 'Red or white. Ask for today’s bottles.', price: 650, tags: ['VG', 'GF'] },
    ],
  },
]
