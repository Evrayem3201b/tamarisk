// All photographs are free to use under the Unsplash License (https://unsplash.com/license).
// They are linked from Unsplash's image CDN. For production, download each one from its
// Unsplash page, save it in public/images/ and change `src` below to the local path.

const cdn = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${width}`

export const photos = {
  hero: {
    src: cdn('photo-1762806883627-4bcbfad98a2c', 2400),
    alt: '',
    credit: 'Roman',
    page: 'https://unsplash.com/photos/mLPNw6L5t5o',
  },
  menu: {
    src: cdn('photo-1695683948382-868cd8d516fe', 1400),
    alt: 'Steaks on a wooden cutting board',
    credit: 'Cristi Caval',
    page: 'https://unsplash.com/photos/3pCrvi2JH-M',
  },
  aged: {
    src: cdn('photo-1666013942642-b7b54ecafd7d', 1000),
    alt: 'Marbled raw beef on a wooden board',
    credit: 'Sergey Kotenev',
    page: 'https://unsplash.com/photos/ZKv9WGWMOLk',
  },
  fired: {
    src: cdn('photo-1742648167623-f8b3b3bfd36b', 1000),
    alt: 'Flames leaping from a charcoal grill',
    credit: 'Tahmeed Ahmad',
    page: 'https://unsplash.com/photos/Zt3iERu0T_E',
  },
  rested: {
    src: cdn('photo-1690983329845-638ec321647d', 1000),
    alt: 'Steaks and a knife on a wooden board',
    credit: 'Sergey Kotenev',
    page: 'https://unsplash.com/photos/cEJGctX_DgI',
  },
}
