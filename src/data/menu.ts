export interface MenuItem {
  id: string
  name: string
  category: string
  price: number | null
  description?: string
  source: 1 | 2 | 3
  portion?: 'Half' | 'Full'
}

type Entry = [name: string, price: number | null, portion?: MenuItem['portion']]
type Section = { name: string; source: MenuItem['source']; items: Entry[] }

// Source numbers correspond to photos/menu1.jpg, menu2.jpg and menu3.jpg.
// Null denotes an obscured price. Rows with unreadable names are omitted.
const sections: Section[] = [
  {
    name: 'Indian / Chinese Starters', source: 1,
    items: [
      ['Finger Chips', 100], ['Gobi Manchurian', 130], ['Gobi Magnet', 150],
      ['Gobi 65', 130], ['Cheese Corn Nuggets', 140], ['Veg Manchurian', 140],
      ['Veg Magnet', 150], ['Veg Lollipop', 160], ['Veg Hot Pan', 160],
      ['Veg Bullet', 160], ['Veg Sismi Filter', 170], ['Honey Chilly Potato', 160],
      ['Babycorn Manchurian', 150], ['Mushroom Manchurian', 150], ['Babycorn Crispy', 160],
      ['Babycorn Chilly', 160], ['Mushroom Chilly', 160], ['Veg Crispy', 130],
      ['Veg 65', 140], ['Veg Hara Bhara Kabab', 190], ['Mushroom Tikka', 200],
      ['Paneer Tikka', 220],
    ],
  },
  {
    name: 'Paneer Starters', source: 1,
    items: [
      ['Paneer Pakoda', 140], ['Paneer Crispy', 170], ['Paneer Hot Garlic', 180],
      ['Paneer Stick', 190], ['Paneer Sismi Filter', 190], ['Paneer Magnet', 180],
      ['Paneer Hot Pan', 180], ['Paneer Saate', 180], ['Paneer Manchurian', 160],
      ['Paneer Chilly', 170], ['Paneer 65', 160],
    ],
  },
  {
    name: 'Noodles', source: 1,
    items: [
      ['Veg Hakka Noodles', 140], ['Schezwan Noodles', 150], ['Singapore Noodles', 160],
      ['Hong Kong Noodles', 160], ['Triple Schezwan Noodles', 170],
    ],
  },
  {
    name: 'Punjabi Swaad', source: 1,
    items: [
      ['Mix Veg', 160], ['Veg Kolhapuri', 180], ['Veg Malvani', 190],
      ['Mushroom Masala', 190], ['Babycorn Masala', 190], ['Mushroom Babycorn Masala', 200],
      ['Veg Kadai', 180], ['Green Peas Masala', 170], ['Veg Tawa', 190],
      ['Veg Kheema', 190], ['Veg Maratha', 190], ['Veg Bhuna Masala', 190],
      ['Veg Hyderabadi', 200], ['Veg Handi', 190], ['Veg Deewani Handi', 200],
      ['Tadaka Handi', 200],
    ],
  },
  {
    name: 'Tamarind Special Dishes', source: 1,
    items: [
      ['Tamarind Special', 350], ['Kaju Paneer Masala', 240], ['Veg Chamcham', 200],
      ['Veg Thoofani', 200], ['Veg Peshawari', 220], ['Veg Mumthaz', 220],
      ['Veg Khazana', 220], ['Veg Anarkali', 220], ['Veg Kotmiri', 190],
      ['Veg Chilly Milly', 190], ['Veg Lasooni', 190], ['Veg Kofta', 230],
      ['Veg Patiyala', 240],
    ],
  },
  {
    name: 'Chinese Rice', source: 2,
    items: [
      ['Veg Fried Rice', 150], ['Schezwan Fried Rice', 160], ['Singapore Fried Rice', 170],
      ['Hong Kong Fried Rice', 170], ['Kaju Fried Rice', 190], ['Paneer Fried Rice', 190],
      ['Mushroom Fried Rice', 170], ['Triple Schezwan Fried Rice', 190],
    ],
  },
  {
    name: 'Daal', source: 2,
    items: [
      ['Plain Dal', null], ['Dal Fry', 120], ['Dal Fry Butter', 130], ['Dal Kolhapuri', 140],
      ['Dal Tadaka', 140], ['Daal Palak', 140], ['Daal Makhani', 150],
    ],
  },
  {
    name: 'Jain Special', source: 2,
    items: [
      ['Paneer Butter Masala', 220], ['Kaju Butter Masala', 220], ['Palak Paneer', 220],
      ['Paneer Makhanwala', 230], ['Green Peas Masala', 170],
    ],
  },
  {
    name: 'Kaju Special', source: 3,
    items: [
      ['Kaju Masala', 200], ['Kaju Kolhapuri', 210], ['Kaju Rhavari', 220],
      ['Kaju Butter Masala', 220], ['Kaju Kadai', 220], ['Kaju Bahar', 220],
    ],
  },
  {
    name: 'Palak Special', source: 3,
    items: [
      ['Lasooni Palak', 180], ['Dal Palak', 170], ['Green Peas Palak', 170], ['Plain Palak', 170],
    ],
  },
  {
    name: 'Paneer Special', source: 3,
    items: [
      ['Paneer Rajwadi', 230], ['Paneer Peshwari', 230], ['Paneer Bhatinda', 230],
      ['Paneer Thoofani', 230], ['Paneer Pasanda', 230], ['Paneer Masala', 190],
      ['Paneer Kolhapuri', 200], ['Paneer Tikka Masala', 210], ['Paneer Butter Masala', 220],
      ['Paneer Mutter', 220], ['Paneer Mushroom', 230], ['Paneer Kadai', 230],
      ['Paneer Bhurji', 230], ['Paneer Handi', 230], ['Paneer Chingari', 230], ['Palak Paneer', 220],
    ],
  },
  {
    name: 'Sweet Dishes', source: 3,
    items: [
      ['Malai Kofta', 250], ['Methi Malai Mutter', 210], ['Veg Jaipuri', 220],
      ['Veg Makhanwala', 210], ['Paneer Butter Masala', 220], ['Kaju Butter Masala', 220],
      ['Kaju Makhanwala', 230], ['Kaju Kurma', 230], ['Paneer Makhanwala', 230],
    ],
  },
  {
    name: 'Roti', source: 3,
    items: [
      ['Roti', 20], ['Butter Roti', 25], ['Garlic Roti', 35], ['Butter Garlic Roti', 40],
      ['Kulcha', 35], ['Butter Kulcha', 40], ['Naan', 40], ['Butter Naan', 45],
      ['Garlic Naan', 45], ['Butter Garlic Naan', 50], ['Stuff Parota', 90],
      ['Aloo Parota', 80], ['Paneer Parota', 90],
    ],
  },
  {
    name: 'Indian Rice', source: 3,
    items: [
      ['Steam Rice', 70, 'Half'], ['Steam Rice', 90, 'Full'], ['Jeera Rice', 90, 'Half'],
      ['Jeera Rice', 120, 'Full'], ['Khuska Rice', 140], ['Curd Rice', 120],
      ['Ghee Rice', 160], ['Masala Rice', 150], ['Veg Pulav', 160], ['Green Peas Pulav', 180],
      ['Kaju Mutter Pulav', 180], ['Paneer Mutter Pulav', 180], ['Dal Khichadi', 160],
      ['Palak Khichadi', 160], ['Palak Rice', 150], ['Veg Biryani', 190],
    ],
  },
]

export const menuCategories = sections.map(section => section.name)
export const menu: MenuItem[] = sections.flatMap(section =>
  section.items.map(([name, price, portion]) => ({
    id: [section.name, name, portion].filter(Boolean).join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: section.name,
    name,
    price,
    source: section.source,
    portion,
  })),
)

export const menuItems = menu
