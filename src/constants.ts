export type Rarity = 'COMMON' | 'UNCOMMON' | 'RARE' | 'ULTRA-RARE' | 'LEGENDARY';

export interface Pet {
  id: string;
  name: string;
  rarity: Rarity;
  year: number;
  price: number;
  imageUrl: string;
  author: string;
  authorTelegram: string;
}

export const PETS: Pet[] = [
  {
    id: '1',
    name: 'Біла мавпа',
    rarity: 'LEGENDARY',
    year: 2020,
    price: 25.20,
    imageUrl: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '2',
    name: 'Механо-щеня',
    rarity: 'LEGENDARY',
    year: 2022,
    price: 14.80,
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '3',
    name: 'Фенек',
    rarity: 'UNCOMMON',
    year: 2021,
    price: 1.50,
    imageUrl: 'https://images.unsplash.com/photo-1516934024742-b461fba47600?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '4',
    name: 'Червона панда',
    rarity: 'ULTRA-RARE',
    year: 2023,
    price: 8.20,
    imageUrl: 'https://images.unsplash.com/photo-1544253710-b9690196884a?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '5',
    name: 'Золотий пінгвін',
    rarity: 'LEGENDARY',
    year: 2024,
    price: 45.00,
    imageUrl: 'https://images.unsplash.com/photo-1517783999520-f068d7431a60?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '6',
    name: 'Коханий кіт',
    rarity: 'COMMON',
    year: 2019,
    price: 0.80,
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '7',
    name: 'Крижаний дракон',
    rarity: 'LEGENDARY',
    year: 2021,
    price: 99.00,
    imageUrl: 'https://images.unsplash.com/photo-1535941323135-c6eaaeb5c09d?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '8',
    name: 'Тіньовий вовк',
    rarity: 'ULTRA-RARE',
    year: 2022,
    price: 12.50,
    imageUrl: 'https://images.unsplash.com/photo-1550747528-cdb4592f13f8?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '9',
    name: 'Райдужний поні',
    rarity: 'RARE',
    year: 2020,
    price: 5.75,
    imageUrl: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  {
    id: '10',
    name: 'Галактичний тигр',
    rarity: 'LEGENDARY',
    year: 2024,
    price: 150.00,
    imageUrl: 'https://images.unsplash.com/photo-1508061263366-f779ac9bb442?auto=format&fit=crop&q=80&w=400',
    author: '@snake_kol',
    authorTelegram: 'https://t.me/snake_kol'
  },
  // Dynamic generation for bulk
  ...Array.from({ length: 120 }, (_, i) => {
    const names = ['Леопард', 'Єдиноріг', 'Гіпопотам', 'Коала', 'Капібара', 'Фенікс', 'Грифон', 'Лисиця', 'Сова', 'Ведмідь'];
    const rarities: Rarity[] = ['COMMON', 'UNCOMMON', 'RARE', 'ULTRA-RARE', 'LEGENDARY'];
    const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024];
    
    const rarity = rarities[Math.floor(Math.random() * rarities.length)];
    const price = rarity === 'LEGENDARY' ? 20 + Math.random() * 80 : 1 + Math.random() * 15;
    const photoIds = [
      '1540573133985-87b6da6d54a9', '1583337130417-3346a1be7dee', '1516934024742-b461fba47600', 
      '1544253710-b9690196884a', '1517783999520-f068d7431a60', '1514888286974-6c03e2ca1dba',
      '1535941323135-c6eaaeb5c09d', '1550747528-cdb4592f13f8', '1553284965-83fd3e82fa5a', 
      '1508061263366-f779ac9bb442', '1450778869180-41d0601e046e', '1533738363-b7f9aef128ce',
      '1537151608828-ea2b11777ee8', '1561037404-61cd46aa615b', '1548191265-cc70d3d45ba1',
      '1592194996308-7b43878e84a6', '1583511655857-d19b40a7a54e', '1530281700549-e82e7bf110d6',
      '1518717758536-85ae29035b6d', '1543852786-1cf6624b9987', '1495360010541-f48722b31fbc',
      '1511275539165-cc46b1ee8960', '1548681528-6a5c45b66b42', '1517849845537-4d257902454a',
      '1548676673-524035627692', '1534361960057-19889dbad6da', '1554611568-d1f27e6eb009',
      '1472053092455-ee16a8b358b9', '1568605117036-5fe5e7bab0b7', '1520315342629-6ea920342248',
      '1511210115316-3997d6205791', '1504208434309-cb69cd09169a', '1560114920-f611986448c3',
      '1563223126-be8f81015694', '1559190394-df5a28aab3c5', '1541364983171-611b60f383d8',
      '157406841dd3-e16e00344b01', '1526336024174-e58f5fa0f032', '1444212503251-181313cf2748',
      '1520560321638-3f8c37ed8836', '1543466834-d9753f77c060', '1552728080-74517eb35011',
      '1425016627033-0571e448278e', '1533743983640-32a047cf3375', '1517423440428-a5a00ad4ef34',
      '1534361917726-05f9024a1b5c', '1598133894002-f0449fbd4cc2', '1535933542477-2cd7aacc2231',
      '1564349683326-130dad33b03b', '1516222334051-15b1ebe205ec', '1591769225440-811ad7d67ca2'
    ];
    
    return {
      id: `p-${i + 11}`,
      name: `${names[i % names.length]} #${i + 1}`,
      rarity,
      year: years[i % years.length],
      price: parseFloat(price.toFixed(2)),
      imageUrl: `https://images.unsplash.com/photo-${photoIds[i % photoIds.length]}?auto=format&fit=crop&q=80&w=400`,
      author: '@snake_kol',
      authorTelegram: 'https://t.me/snake_kol'
    };
  })
];

export const RARITY_COLORS: Record<Rarity, string> = {
  'COMMON': 'text-gray-400',
  'UNCOMMON': 'text-green-400',
  'RARE': 'text-blue-400',
  'ULTRA-RARE': 'text-pink-400',
  'LEGENDARY': 'text-orange-500'
};
