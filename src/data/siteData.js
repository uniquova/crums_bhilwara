import { images } from './images';

const WHATSAPP_BASE = 'https://wa.me/919680056726';

export const waLink = (message) =>
  `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;

export const SITE_INFO = {
  brandName: "berry n’ crumbs",
  displayName: "Berry N' Crumbs",
  tagline: 'A Little Magic in Every Crumb.',
  phoneDisplay: '+91 96800 56726',
  phoneHref: 'tel:+919680056726',
  address: 'Bank of Baroda, near Basant Vihar Colony, Gandhi Nagar, Bhilwara, Rajasthan 311001',
  hoursShort: '11:30 AM – 11:30 PM',
  hoursLabel: 'Open Daily · 11:30 AM – 11:30 PM',
  instagramHandle: '@berryncrumbs_',
  instagramUrl: 'https://www.instagram.com/berryncrumbs_/',
  zomatoUrl: 'https://www.zomato.com/bhilwara/restaurants?q=berry%20n%20crumbs',
  zomatoScore: '4.3',
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Berry%20n%27%20Crumbs%20Gandhi%20Nagar%20Bhilwara%20Rajasthan%20311001',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Berry%20n%27%20Crumbs%2C%20Bank%20of%20Baroda%2C%20near%20Basant%20Vihar%20Colony%2C%20Gandhi%20Nagar%2C%20Bhilwara%2C%20Rajasthan%20311001',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Berry%20n%27%20Crumbs%2C%20Gandhi%20Nagar%2C%20Bhilwara%2C%20Rajasthan%20311001&z=16&output=embed',
  orderWaUrl: waLink("Hi Berry n' Crumbs! I'd like to place an order."),
  chatWaUrl: waLink("Hi Berry n' Crumbs!"),
  celebrationWaUrl: waLink("Hi Berry n' Crumbs! I'd like to plan a celebration cake."),
};

export const NAV_LINKS = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'story', num: '02', label: 'Our Story' },
  { id: 'menu', num: '03', label: 'Menu' },
  { id: 'gallery', num: '04', label: 'Gallery' },
  { id: 'visit', num: '05', label: 'Visit Us' },
  { id: 'contact', num: '06', label: 'Contact' },
];

export const FOOTER_QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#story', label: 'Our Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#celebrations', label: 'Celebrations' },
  { href: '#visit', label: 'Visit Us' },
];

export const CATEGORIES = [
  {
    title: 'Celebration Cakes',
    image: images.catCelebration,
    alt: 'White celebration cake with red roses',
    delay: '0s',
    waMessage: "Hi Berry n' Crumbs! I'd like to know more about Celebration Cakes.",
  },
  {
    title: 'Chocolate Desserts',
    image: images.catChocolate,
    alt: 'Rich chocolate dessert with chocolate fan decoration',
    delay: '.07s',
    waMessage: "Hi Berry n' Crumbs! I'd like to know more about Chocolate Desserts.",
  },
  {
    title: 'Cheesecakes',
    image: images.catCheesecake,
    alt: 'Creamy caramel cheesecake',
    delay: '.14s',
    waMessage: "Hi Berry n' Crumbs! I'd like to know more about Cheesecakes.",
  },
  {
    title: 'Brownies & Pastries',
    image: images.catBrownies,
    alt: 'Stack of fudgy chocolate brownies',
    delay: '.21s',
    waMessage: "Hi Berry n' Crumbs! I'd like to know more about Brownies and Pastries.",
  },
  {
    title: 'Waffles & Treats',
    image: images.catWaffles,
    alt: 'Golden waffle topped with strawberries',
    delay: '.28s',
    waMessage: "Hi Berry n' Crumbs! I'd like to know more about Waffles and Treats.",
  },
  {
    title: 'Sweet Gifting',
    image: images.catGifting,
    alt: 'Pink gift box tied with a satin bow',
    delay: '.35s',
    waMessage: "Hi Berry n' Crumbs! I'd like to know more about Sweet Gifting.",
  },
];

export const MENU_FILTERS = [
  { id: 'all', label: 'All Bestsellers' },
  { id: 'fruit', label: 'Fruit & Berry' },
  { id: 'choco', label: 'Rich Chocolate' },
  { id: 'biscoff', label: 'Biscoff & Cream' },
  { id: 'caramel', label: 'Caramel & Celebration' },
];

export const BESTSELLERS = [
  {
    id: 'pineapple',
    name: 'Pineapple Cake',
    weight: '500 g',
    category: 'fruit',
    image: images.prodPineapple,
    alt: 'Pineapple cake topped with pineapple cream swirls',
    description: 'Light, airy sponge layered with sweet pineapple and billows of fresh cream.',
    delay: '0s',
    waMessage: "Hi Berry n' Crumbs! I'd like to enquire about the Pineapple Cake (500 g).",
  },
  {
    id: 'butterscotch',
    name: 'Butterscotch Cake',
    weight: '500 g',
    category: 'caramel',
    image: images.prodButterscotch,
    alt: 'Butterscotch cake with cream rosettes and praline topping',
    description: 'Crunchy butterscotch praline folded into soft, cloud-like cream.',
    delay: '.08s',
    waMessage: "Hi Berry n' Crumbs! I'd like to enquire about the Butterscotch Cake (500 g).",
  },
  {
    id: 'blueberry',
    name: 'Blueberry Cake',
    weight: '500 g',
    category: 'fruit',
    image: images.prodBlueberry,
    alt: 'Blueberry cake with a white chocolate drip and berry compote',
    description: 'Fluffy white sponge finished with a burst of tangy-sweet blueberries.',
    delay: '.16s',
    waMessage: "Hi Berry n' Crumbs! I'd like to enquire about the Blueberry Cake (500 g).",
  },
  {
    id: 'biscoff',
    name: 'Biscoff Cake',
    weight: '500 g',
    category: 'biscoff',
    image: images.prodBiscoff,
    alt: 'Biscoff cake with caramelised biscuit swirls and a biscuit tile on top',
    description: 'Caramelised biscuit spread and crumble over dreamy vanilla cream.',
    delay: '.24s',
    waMessage: "Hi Berry n' Crumbs! I'd like to enquire about the Biscoff Cake (500 g).",
  },
  {
    id: 'mousse',
    name: 'Belgian Mousse Cake',
    weight: '500 g',
    category: 'choco',
    image: images.prodMousse,
    alt: 'Belgian chocolate mousse cake with chocolate sails and drizzle',
    description: 'Silky Belgian-style chocolate mousse on a decadent cocoa base.',
    delay: '.32s',
    waMessage: "Hi Berry n' Crumbs! I'd like to enquire about the Belgian Mousse Cake (500 g).",
  },
];

export const GALLERY_TILES = [
  {
    className: 'tile t-a',
    image: images.cafe1,
    alt: 'Café interior with blush pink chairs, red-and-white balloons and a window-side table',
    caption: 'The blush-pink café corner',
  },
  {
    className: 'tile t-b',
    image: images.cafe2,
    alt: 'Cosy seating under hanging greenery',
    caption: 'Greenery & golden light',
  },
  {
    className: 'tile t-c',
    image: images.cafe3,
    alt: 'Warm café corner with an arched green wall, neon sign and fresh flower display',
    caption: 'A little magic corner',
  },
  {
    className: 'tile t-d',
    image: images.celeb2,
    alt: 'Pink celebration gift hampers arranged at the café',
    caption: 'Gifting & hampers',
  },
  {
    className: 'tile t-e',
    image: images.catWaffles,
    alt: 'Fresh strawberry waffle',
    caption: 'Fresh from the oven',
  },
  {
    className: 'tile t-f',
    image: images.catCheesecake,
    alt: 'Caramel cheesecake slice',
    caption: 'Caramel dreams',
  },
];

export const CELEBRATION_PHOTOS = [
  {
    image: images.celeb1,
    alt: 'Purple Happy Anniversary celebration cake with chocolate drizzle',
  },
  {
    image: images.celeb2,
    alt: 'Pink celebration gift hampers with treats',
  },
  {
    image: images.celeb3,
    alt: 'Chocolate celebration cake with caramel drizzle and waffle decoration',
  },
  {
    image: images.celeb4,
    alt: 'Biscoff cheesecake with caramel drizzle',
  },
];

export const INSTAGRAM_TILES = [
  { image: images.prodBlueberry },
  { image: images.catWaffles },
  { image: images.celeb1 },
  { image: images.heroPolaroid },
  { image: images.catGifting },
  { image: images.cafe2 },
];
