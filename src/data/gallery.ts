import type { PhotoData } from '../Photo'

function photo(slug: string, width: number, label: string, alt: string, category: string): PhotoData {
  const path = '/images/' + slug
  return {
    src: path + '-' + width + '.webp', width, alt, label, category,
    ...(width > 640 ? {small: path + '-640.webp', smallWidth: 640} : {}),
  }
}

export const exterior = photo('exterior/illuminated-entrance', 1024, 'The entrance at dusk', 'The illuminated Kannada and English Tamarind sign above the glass entrance', 'Exterior')
export const daylight = photo('exterior/daytime-storefront', 1024, 'The roadside storefront', 'The striped facade and glass doors overlooking Nipani-Mahalingpur Road', 'Exterior')
export const mural = photo('interior/folk-art-mural', 1024, 'The mural dining room', 'White folk-art figures above dark wooden tables in the dining room', 'Interior')
export const dining = photo('interior/dining-room', 1600, 'Inside the dining room', 'Pendant lights and rows of wooden dining tables between concrete pillars', 'Interior')
export const garden = photo('gallery/garden-tables', 1280, 'The garden tables', 'Tables and chairs beside a softly lit garden wall after dark', 'Exterior')
export const menuPhotos = [
  photo('menu/starters-and-noodles', 2048, 'Menu card 1', 'Photographed menu spread with starters, noodles and main courses', 'Menu'),
  photo('menu/punjabi-rice-and-dal', 577, 'Menu card 2', 'Printed menu page with rice and dal selections', 'Menu'),
  photo('menu/paneer-roti-and-rice', 1024, 'Menu card 3', 'Printed menu spread with paneer, palak, roti and rice', 'Menu'),
]
export const gallery = [exterior, mural, garden, daylight, dining, ...menuPhotos]
export const food = [
  {slug:'gobi-manchurian', label:'Gobi Manchurian', author:'Ranjitkumardharshini', original:'Delicious_Gobi_Manchurian.jpg', publicDomain:true},
  {slug:'paneer-tikka', label:'Paneer Tikka', author:'Muskansriv317', original:'Tandoori_Paneer_Tikka.jpg', publicDomain:false},
  {slug:'jeera-rice', label:'Jeera Rice', author:'Marajozkee', original:'Jeera_rice.jpg', publicDomain:false},
].map(item => ({
  ...photo('food/'+item.slug, 960, item.label, 'Representative photograph of '+item.label, 'Food'),
  author:item.author, source:'https://commons.wikimedia.org/wiki/File:'+item.original,
  license:item.publicDomain?'CC0':'CC BY-SA 4.0',
  licenseUrl:item.publicDomain?'https://creativecommons.org/publicdomain/zero/1.0/':'https://creativecommons.org/licenses/by-sa/4.0/'
}))
