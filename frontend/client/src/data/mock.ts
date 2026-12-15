// Сид-данные по референсу. Пути к фото — в PHOTOS (сюда подставим экспорты из Фигмы).
// import type { CategoryId, Listing, Seller, UserProfile } from './objects';
import type { CategoryId } from './objects/CategoryId';
import type { Listing } from './objects/Listing';
import type { Seller } from './objects/Seller';
import type { UserProfile } from './objects/UserProfile';

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`

export const PHOTOS = {
  bike: u('photo-1485965120184-e220f721d03e'),
  books: u('photo-1495446815901-a7297e633e8d'),
  books2: u('photo-1544716278-ca5e3f4abd8c'),
  lamp: u('photo-1507473885765-e6ed057f782c'),
  lamp2: u('photo-1513506003901-1e6a229e2d15'),
  calc: u('photo-1554224155-6726b3ff858f'),
  headphones: u('photo-1505740420928-5e560c06d30e'),
  hoodie: u('photo-1556821840-3a63f95609a7'),
  notes: u('photo-1456513080510-7bf3a84b82f8'),
  backpack: u('photo-1553062407-98eeb64c6a62'),
  plaid: u('photo-1522708323590-d24dbb6b0267'),
  avatar: u('photo-1494790108377-be9c29b29330'),
}

export const DEMO_PHOTOS: Record<CategoryId, string[]> = {
  study: [PHOTOS.books, PHOTOS.notes],
  tech: [PHOTOS.calc, PHOTOS.headphones],
  home: [PHOTOS.lamp, PHOTOS.lamp2],
  clothes: [PHOTOS.hoodie, PHOTOS.backpack],
}

export const CATEGORIES: { id: CategoryId; label: string; icon: string; tint: string; subs: string[] }[] = [
  { id: 'study', label: 'Учёба', icon: 'book', tint: 'var(--green-100)', subs: ['Учебники', 'Конспекты', 'Канцелярия'] },
  { id: 'tech', label: 'Техника', icon: 'laptop', tint: 'var(--blue-100)', subs: ['Ноутбуки', 'Калькуляторы', 'Наушники', 'Транспорт', 'Аксессуары'] },
  { id: 'home', label: 'Для дома', icon: 'home', tint: 'var(--amber-100)', subs: ['Освещение', 'Посуда', 'Текстиль', 'Мебель'] },
  { id: 'clothes', label: 'Одежда', icon: 'shirt', tint: 'var(--rose-100)', subs: ['Толстовки', 'Верхняя одежда', 'Обувь', 'Аксессуары'] },
]

export const LOCATIONS = ['Общежитие №6', 'Общежитие №3', 'Главный корпус', 'Академгородок']

const now = Date.now()
const min = (n: number) => now - n * 60_000
const hrs = (n: number) => min(n * 60)
const days = (n: number) => hrs(n * 24)

const sellers: Record<string, Seller> = {
  danil: { id: 'danil', name: 'Данил', rating: 4.8, deals: 12, contacts: { email: 'd.kotov@g.nsu.ru', vk: 'daniil.k', tg: '@daniil_k' } },
  misha: { id: 'misha', name: 'Миша', rating: 4.6, deals: 7, contacts: { email: 'm.pavlov@g.nsu.ru', vk: 'misha.p' } },
  ksenia: { id: 'ksenia', name: 'Ксения', rating: 4.9, deals: 21, contacts: { email: 'k.rogova@g.nsu.ru', vk: 'ksenia.r', tg: '@ksu_r' } },
  pavel: { id: 'pavel', name: 'Павел', rating: 4.5, deals: 4, contacts: { email: 'p.sizov@g.nsu.ru', tg: '@pavel_s' } },
  irina: { id: 'irina', name: 'Ирина', rating: 5.0, deals: 9, contacts: { email: 'i.lebedeva@g.nsu.ru', vk: 'irina.l' } },
  timur: { id: 'timur', name: 'Тимур', rating: 4.7, deals: 6, contacts: { email: 't.akhmetov@g.nsu.ru', vk: 'timur.a', tg: '@timur_a' } },
  sonya: { id: 'sonya', name: 'Соня', rating: 4.8, deals: 11, contacts: { email: 's.moroz@g.nsu.ru', tg: '@sonya_m' } },
}

export const seedUser: UserProfile = {
  name: 'Аня Смирнова', about: 'Студентка НГУ', email: 'a.smirnova@g.nsu.ru',
  avatar: PHOTOS.avatar, rating: 4.2, reviews: 8, vk: 'anya.smirnova', tg: '@anya_nsu',
}

export const seedListings: Listing[] = [
  { id: 'l-bike', title: 'Велосипед для кампуса', price: 8500, category: 'tech', subcategory: 'Транспорт', condition: 'used', description: 'Городской велосипед, 7 скоростей. Идеально между корпусами и общагой. Недавно обслужен: смазана цепь, подкачаны колёса. Есть крылья и подножка.', photos: [PHOTOS.bike], location: 'Общежитие №6', createdAt: min(10), views: 156, status: 'active', sellerId: 'danil', seller: sellers.danil },
  { id: 'l-books', title: 'Фихтенгольц, 3 тома', price: 1200, oldPrice: 1500, category: 'study', subcategory: 'Учебники', condition: 'like-new', description: 'Классический курс дифференциального и интегрального исчисления. Все три тома, страницы чистые, без пометок.', photos: [PHOTOS.books], location: 'Главный корпус', createdAt: min(25), views: 18, status: 'active', sellerId: 'me' },
  { id: 'l-lamp', title: 'Настольная лампа', price: 700, category: 'home', subcategory: 'Освещение', condition: 'like-new', description: 'Удобная лампа для вечерней учёбы. Всё работает, без царапин. Лампочка в комплекте. Продаю, потому что переезжаю из общежития.', photos: [PHOTOS.lamp, PHOTOS.lamp2], location: 'Общежитие №6', createdAt: hrs(1), views: 42, status: 'active', sellerId: 'me' },
  { id: 'l-casio', title: 'Калькулятор Casio', price: 900, category: 'tech', subcategory: 'Калькуляторы', condition: 'used', description: 'Инженерный калькулятор, спасал на всех контрольных по физике. Работает отлично, батарейка свежая. Крышка-чехол в комплекте.', photos: [PHOTOS.calc], location: 'Общежитие №3', createdAt: hrs(2), views: 87, status: 'active', sellerId: 'misha', seller: sellers.misha },
  { id: 'l-sony', title: 'Наушники Sony WH-1000XM4', price: 9500, category: 'tech', subcategory: 'Наушники', condition: 'used', description: 'Шумоподавление — то, что нужно для работы в читалке. Амбушюры в хорошем состоянии, кейс и кабель в комплекте.', photos: [PHOTOS.headphones], location: 'Академгородок', createdAt: hrs(3), views: 203, status: 'active', sellerId: 'ksenia', seller: sellers.ksenia },
  { id: 'l-hoodie', title: 'Худи НГУ, размер M', price: 1400, category: 'clothes', subcategory: 'Толстовки', condition: 'like-new', description: 'Мерч НГУ, надевал пару раз. Тёплое, с начёсом, принт не потёрся. Подойдёт на рост 170–180.', photos: [PHOTOS.hoodie], location: 'Главный корпус', createdAt: hrs(5), views: 64, status: 'active', sellerId: 'pavel', seller: sellers.pavel },
  { id: 'l-notes', title: 'Конспекты по матанализу, 1–2 сем', price: 0, category: 'study', subcategory: 'Конспекты', condition: 'used', description: 'Отдам даром однокурснику: аккуратные конспекты лекций и семинаров, все доказательства разобраны. Забирать в шестой общаге.', photos: [PHOTOS.notes], location: 'Общежитие №6', createdAt: hrs(26), views: 310, status: 'active', sellerId: 'irina', seller: sellers.irina },
  { id: 'l-backpack', title: 'Рюкзак городской, 25 л', price: 1900, category: 'clothes', subcategory: 'Аксессуары', condition: 'used', description: 'Отделение для ноутбука 15", водоотталкивающая ткань. Молнии целые, лямки удобные.', photos: [PHOTOS.backpack], location: 'Академгородок', createdAt: hrs(30), views: 51, status: 'active', sellerId: 'timur', seller: sellers.timur },
  { id: 'l-plaid', title: 'Плед и подушки в общагу', price: 1100, category: 'home', subcategory: 'Текстиль', condition: 'like-new', description: 'Комплект: мягкий плед 150×200 и две декоративные подушки. Постирано, без пятен.', photos: [PHOTOS.plaid], location: 'Общежитие №6', createdAt: days(2), views: 33, status: 'active', sellerId: 'sonya', seller: sellers.sonya },

  // Проданные — «5 вещей нашли дом»
  { id: 's-lamp', title: 'Лампа настольная, белая', price: 650, category: 'home', subcategory: 'Освещение', condition: 'used', description: 'Продана соседке по этажу.', photos: [PHOTOS.lamp2], location: 'Общежитие №6', createdAt: days(4), soldAt: days(3), views: 96, status: 'sold', sellerId: 'me' },
  { id: 's-irodov', title: 'Задачник по физике, Иродов', price: 450, category: 'study', subcategory: 'Учебники', condition: 'used', description: 'Классика для общих физпрактикумов.', photos: [PHOTOS.books2], location: 'Главный корпус', createdAt: days(7), soldAt: days(6), views: 120, status: 'sold', sellerId: 'me' },
  { id: 's-mousepad', title: 'Коврик для мыши XL', price: 300, category: 'tech', subcategory: 'Аксессуары', condition: 'like-new', description: 'Большой, на весь стол.', photos: [], location: 'Общежитие №6', createdAt: days(10), soldAt: days(9), views: 45, status: 'sold', sellerId: 'me' },
  { id: 's-mug', title: 'Термокружка 500 мл', price: 550, category: 'home', subcategory: 'Посуда', condition: 'used', description: 'Держит тепло до 6 часов.', photos: [], location: 'Главный корпус', createdAt: days(13), soldAt: days(12), views: 71, status: 'sold', sellerId: 'me' },
  { id: 's-case', title: 'Чехол для ноутбука 13"', price: 700, category: 'tech', subcategory: 'Аксессуары', condition: 'like-new', description: 'Мягкий, с карманом для зарядки.', photos: [], location: 'Общежитие №6', createdAt: days(16), soldAt: days(15), views: 58, status: 'sold', sellerId: 'me' },

  // Черновик
  { id: 'd-lock', title: 'Велозамок U-lock', price: 800, category: 'tech', subcategory: 'Транспорт', condition: 'used', description: 'Надёжный U-образный замок, два ключа. Надо добавить фото.', photos: [], location: 'Общежитие №6', createdAt: days(1), views: 0, status: 'draft', sellerId: 'me' },
]