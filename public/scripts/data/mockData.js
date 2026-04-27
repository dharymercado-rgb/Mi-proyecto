export const mockRestaurants = [
  {
    id: 'burgers',
    name: 'Food Fast Burgers',
    type: 'burgers',
    logo: 'foot fast burgers.png',
    description: 'Especializados en hamburguesas artesanales y papas crujientes.',
    url: 'menu.html?restaurant=burgers',
    minDuration: 1,
    maxDuration: 3
  },
  {
    id: 'italian',
    name: 'Italian Taste',
    type: 'italian',
    logo: 'Italian Taste.png',
    description: 'Auténtica cocina italiana con pastas y pizzas artesanales.',
    url: 'menu.html?restaurant=italian',
    minDuration: 1,
    maxDuration: 2
  },
  {
    id: 'mexican',
    name: 'Viva México',
    type: 'mexican',
    logo: 'Viva mexico.png',
    description: 'Tacos y burritos llenos de sabor y color.',
    url: 'menu.html?restaurant=mexican',
    minDuration: 1,
    maxDuration: 2
  },
  {
    id: 'cafe',
    name: 'Café Aroma',
    type: 'cafe',
    logo: 'cafe aroma.png',
    description: 'Postres, café y un ambiente cálido para disfrutar.',
    url: 'menu.html?restaurant=cafe',
    minDuration: 1,
    maxDuration: 2
  }
];

export const mockTables = {
  burgers: {
    layout: { columns: 4, gap: '14px' },
    items: [
      { id: 1, name: 'M1', label: 'Mesa 1', style: 'standard' },
      { id: 2, name: 'M2', label: 'Mesa 2', style: 'standard' },
      { id: 3, name: 'B1', label: 'Barra 1', style: 'bar' },
      { id: 4, name: 'V1', label: 'VIP 1', style: 'vip' },
      { id: 5, name: 'T1', label: 'Terraza 1', style: 'terraza' },
      { id: 6, name: 'T2', label: 'Terraza 2', style: 'terraza' },
      { id: 7, name: 'M3', label: 'Mesa 3', style: 'standard' },
      { id: 8, name: 'M4', label: 'Mesa 4', style: 'standard' },
      { id: 9, name: 'B2', label: 'Barra 2', style: 'bar' },
      { id: 10, name: 'V2', label: 'VIP 2', style: 'vip' },
      { id: 11, name: 'M5', label: 'Mesa 5', style: 'standard' },
      { id: 12, name: 'M6', label: 'Mesa 6', style: 'standard' }
    ]
  },
  italian: {
    layout: { columns: 3, gap: '16px' },
    items: [
      { id: 1, name: 'M1', label: 'Mesa 1', style: 'standard' },
      { id: 2, name: 'M2', label: 'Mesa 2', style: 'standard' },
      { id: 3, name: 'V1', label: 'VIP 1', style: 'vip' },
      { id: 4, name: 'V2', label: 'VIP 2', style: 'vip' },
      { id: 5, name: 'T1', label: 'Terraza 1', style: 'terraza' },
      { id: 6, name: 'B1', label: 'Barra 1', style: 'bar' }
    ]
  },
  mexican: {
    layout: { columns: 6, gap: '14px' },
    items: [
      { id: 1, name: 'M1', label: 'Mesa 1', style: 'standard' },
      { id: 2, name: 'M2', label: 'Mesa 2', style: 'standard' },
      { id: 3, name: 'M3', label: 'Mesa 3', style: 'standard' },
      { id: 4, name: 'B1', label: 'Barra 1', style: 'bar' },
      { id: 5, name: 'T1', label: 'Terraza 1', style: 'terraza' }
    ]
  },
  cafe: {
    layout: { columns: 2, gap: '20px' },
    items: [
      { id: 1, name: 'M1', label: 'Mesa 1', style: 'standard' },
      { id: 2, name: 'M2', label: 'Mesa 2', style: 'standard' },
      { id: 3, name: 'V1', label: 'VIP 1', style: 'vip' },
      { id: 4, name: 'B1', label: 'Barra 1', style: 'bar' }
    ]
  }
};

export const mockMenus = {
  burgers: [
    { id: 'b1', name: 'Burger Clásica', price: 80, image: 'fotos food fast burgers/amburgesa clasica.webp' },
    { id: 'b2', name: 'Doble Queso', price: 120, image: 'fotos food fast burgers/hamburguesa-doble-queso-bacon-1024x683.png' },
    { id: 'b3', name: 'Papas Fritas', price: 30, image: 'fotos food fast burgers/photodune-1669472-french-fries-xs.jpg' },
    { id: 'b4', name: 'Refresco', price: 14, image: 'fotos food fast burgers/unnamed.jpg' }
  ],
  italian: [
    { id: 'i1', name: 'Pasta Carbonara', price: 150, image: 'fotos italian taste/carbonara.jpg' },
    { id: 'i2', name: 'Pizza Margarita', price: 180, image: 'fotos italian taste/margarita.jpg' },
    { id: 'i3', name: 'Pizza', price: 90, image: 'fotos italian taste/pizza.jpg' }
  ],
  mexican: [
    { id: 'm1', name: 'Tacos al Pastor', price: 60, image: 'fotos viva mexico/tacos.jpg' },
    { id: 'm2', name: 'Burrito Supreme', price: 110, image: 'fotos viva mexico/burritos.jpg' },
    { id: 'm3', name: 'Nachos', price: 75, image: 'fotos viva mexico/nachos.jpg' }
  ],
  cafe: [
    { id: 'c1', name: 'Café Latte', price: 45, image: 'cafe aroma/latte.jpg' },
    { id: 'c2', name: 'Cheesecake', price: 85, image: 'cafe aroma/cheesecake.webp' },
    { id: 'c3', name: 'Brownie', price: 35, image: 'cafe aroma/brownie.jpg' }
  ]
};

export const mockUsers = [
  { user: "admin", pass: "1234", name: "Administrador" },
  { user: "test", pass: "test", name: "Usuario Prueba" }
];

export const mockReports = [];

export const mockReservations = {
  burgers: [],
  italian: [],
  mexican: [],
  cafe: []
};
