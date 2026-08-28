import { Product, HeroSlide, Notice, SocialLink, QRCodeConfig, DeliverySettings } from '../src/types.js';

export const initialNotices: Notice[] = [
  {
    id: 'not-1',
    text: '⚡ Special Offer: Free Chip-Level Laptop Health Check & Diagnostic with every service booking! Free delivery on orders above ₹500 across Hindupuram & nearby areas.',
    active: true,
    type: 'offer',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'not-2',
    text: '🚀 High Quality Refurbished Laptops & 4G Solar Cameras in stock with 6 Months Shop Warranty! Contact Naveen Kumar: 9849136933.',
    active: true,
    type: 'info',
    createdAt: new Date().toISOString(),
  }
];

export const initialHeroSlides: HeroSlide[] = [
  {
    id: 'hero-1',
    tag: 'NEW & REFURBISHED LAPTOPS',
    title: 'Top Brand Laptops, Seconds & Certified Refurbished',
    subtitle: 'HP, Dell, Lenovo, ASUS & Apple laptops with warranty, SSD upgrades, genuine OS and complete after-sales support.',
    highlight: 'Starting at just ₹12,999 with 100% Quality Tested Guarantee',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80',
    link: '#products',
    ctaText: 'Explore Laptops',
  },
  {
    id: 'hero-2',
    tag: '4G SOLAR & CCTV CAMERAS',
    title: 'Solar Cameras & Smart Security Solutions',
    subtitle: 'Zero electricity needed! 4G SIM solar PTZ cameras, color night vision, CCTV setup, sales & professional field installation.',
    highlight: 'Protect your farm, godown, house or shop with 360° Solar Surveillance',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80',
    link: '#products',
    ctaText: 'View Solar Cameras',
  },
  {
    id: 'hero-3',
    tag: 'PRINTER SALES & CARTRIDGE SERVICES',
    title: 'Epson, HP, Canon Printers & Instant Servicing',
    subtitle: 'InkTank & Laser printers, fast cartridge toner refill, head unclogging, roller replacement and original ink bottles in stock.',
    highlight: 'Same-day printer repair and cartridge refilling at Hindupuram',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=1000&q=80',
    link: '#products',
    ctaText: 'Printers & Services',
  },
  {
    id: 'hero-4',
    tag: 'EXPERT REPAIRS & SPARES',
    title: 'Master Hardware & Software Chip-Level Services',
    subtitle: 'Motherboard repairing, broken screen replacement, hard disk data recovery, high-speed SSDs, pendrives & genuine computer parts.',
    highlight: 'Direct Owner Naveen Kumar: Call / WhatsApp 9849136933',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1000&q=80',
    link: '#about',
    ctaText: 'Visit Shop in Hindupuram',
  }
];

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'HP Pavilion 15 Thin & Light Laptop (Refurbished - Grade A+)',
    category: 'Laptops Seconds/Refurbished',
    condition: 'Refurbished',
    description: 'Intel Core i5 11th Gen, 16GB DDR4 RAM, 512GB NVMe Ultra-Fast SSD, 15.6" FHD Anti-glare display, Backlit Keyboard, 4-Hour Battery backup, Windows 11 Pro + MS Office pre-activated. 100% hardware certified with 6 months warranty.',
    specifications: ['Core i5 11th Gen', '16GB RAM / 512GB SSD', '15.6" FHD Display', '6 Months Shop Warranty', 'Original HP Fast Charger Included'],
    strikedPrice: 58000,
    sellingPrice: 27999,
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80'
    ],
    deliveryFeeApplicable: true,
    customDeliveryFee: null,
    inStock: true,
    rating: 4.9,
    reviewsCount: 38,
    badge: 'Best Seller',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-2',
    name: 'Dell Latitude 7490 Business Class Laptop (Second Hand / Used)',
    category: 'Laptops Seconds/Refurbished',
    condition: 'Second Hand',
    description: 'Intel Core i7 8th Gen vPro, 8GB RAM, 256GB SSD, Magnesium Alloy body, 14 inch Full HD IPS display, Type-C charging port, Super durable build quality. Best for office work, accounting, online classes & coding.',
    specifications: ['Intel Core i7 Quad Core', '8GB DDR4 RAM', '256GB Fast SSD', '14.0" IPS Anti-Glare', 'Dell Original Adapter'],
    strikedPrice: 42000,
    sellingPrice: 18499,
    images: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80'
    ],
    deliveryFeeApplicable: true,
    customDeliveryFee: null,
    inStock: true,
    rating: 4.8,
    reviewsCount: 29,
    badge: 'Popular',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-3',
    name: 'Epson EcoTank L3210 All-in-One InkTank Color Printer',
    category: 'Printers & Cartridges',
    condition: 'New',
    description: 'Print, Scan, Copy. Ultra-low cost per page printing (7 paise black, 18 paise color). High page yield bottle set included (4,500 pages B&W / 7,500 pages color). Compact integrated tank design with spill-free refill.',
    specifications: ['Print, Scan & Copy', 'High Yield Ink Bottles', 'Borderless 4R Photo Print', '1 Year Official Warranty'],
    strikedPrice: 15499,
    sellingPrice: 12850,
    images: [
      'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=800&q=80'
    ],
    deliveryFeeApplicable: true,
    customDeliveryFee: 150, // Heavy item custom delivery fee
    inStock: true,
    rating: 4.9,
    reviewsCount: 52,
    badge: 'Top Rated',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-4',
    name: '4G SIM Solar PTZ 360° Outdoor CCTV Camera (No Wi-Fi Needed)',
    category: 'Solar & CCTV Cameras',
    condition: 'New',
    description: 'Independent Solar Powered Smart Security Camera with 8W Monocrystalline solar panel and 18000mAh rechargeable battery. Works on any 4G SIM (Jio/Airtel/Vi). 3MP 2K Ultra HD, Full Color Night Vision, PIR human motion detection, 2-way audio & mobile live view app.',
    specifications: ['4G SIM Card Supported', 'Continuous Solar Charging', '355° Pan & 90° Tilt', 'Full Color Night Vision', 'IP66 Weatherproof'],
    strikedPrice: 8500,
    sellingPrice: 4899,
    images: [
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80'
    ],
    deliveryFeeApplicable: true,
    customDeliveryFee: null,
    inStock: true,
    rating: 5.0,
    reviewsCount: 64,
    badge: 'Solar Hot Deal',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-5',
    name: 'Western Digital / Seagate 1TB External Hard Disk (USB 3.0)',
    category: 'Storage & Hardware',
    condition: 'New',
    description: 'High-speed 1TB portable external hard drive with USB 3.0 super speed connectivity. Automatic backup software compatible with Windows, Mac, and Smart TV. Shock-resistant protective chassis. 3 Years replacement warranty.',
    specifications: ['1TB Storage Capacity', 'SuperSpeed USB 3.0', 'Plug and Play', '3 Years Warranty'],
    strikedPrice: 5200,
    sellingPrice: 3899,
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=800&q=80'
    ],
    deliveryFeeApplicable: false, // Free delivery product
    customDeliveryFee: 0,
    inStock: true,
    rating: 4.8,
    reviewsCount: 41,
    badge: 'Free Delivery',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-6',
    name: 'SanDisk Ultra Dual 64GB OTG High-Speed Type-C Pen Drive',
    category: 'Storage & Hardware',
    condition: 'New',
    description: 'Dual connector USB Type-C & Type-A high-speed 3.1 flash drive. Transfer files instantly between smartphones, tablets, laptops and PCs with up to 150MB/s read speeds.',
    specifications: ['64GB Capacity', 'Type-C & Type-A Dual Ports', 'Up to 150MB/s Speed', '5 Years Warranty'],
    strikedPrice: 999,
    sellingPrice: 489,
    images: [
      'https://images.unsplash.com/photo-1624823183492-938818f98c87?auto=format&fit=crop&w=800&q=80'
    ],
    deliveryFeeApplicable: true,
    customDeliveryFee: null, // Subject to standard ₹100 delivery fee if cart < ₹500!
    inStock: true,
    rating: 4.7,
    reviewsCount: 88,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-7',
    name: 'HP Laser 1008w Wireless Monochrome Compact Laser Printer',
    category: 'Printers & Cartridges',
    condition: 'New',
    description: 'Fast, sharp monochrome laser printing up to 21 ppm. Built-in Wi-Fi and Wi-Fi Direct for easy wireless printing straight from your mobile phone or laptop. Compact footprint fits anywhere.',
    specifications: ['Wireless & USB', '21 Pages Per Minute', '150 Sheet Input Tray', '1 Year Warranty'],
    strikedPrice: 16900,
    sellingPrice: 13499,
    images: [
      'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=800&q=80'
    ],
    deliveryFeeApplicable: true,
    customDeliveryFee: 150,
    inStock: true,
    rating: 4.8,
    reviewsCount: 21,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-8',
    name: 'Lenovo IdeaPad Slim 3 15.6" Brand New Laptop (12th Gen i3)',
    category: 'Laptops New',
    condition: 'New',
    description: 'Intel Core i3 12th Gen 1215U, 8GB RAM, 512GB PCIe NVMe SSD, 15.6" FHD IPS, Windows 11 Original, MS Office Home & Student 2021 pre-installed, Arctic Grey finish, Rapid Charge technology.',
    specifications: ['12th Gen Intel Core i3', '8GB RAM + 512GB SSD', 'Dolby Audio Speakers', '1 Year Onsite Warranty'],
    strikedPrice: 48990,
    sellingPrice: 35990,
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'
    ],
    deliveryFeeApplicable: true,
    customDeliveryFee: null,
    inStock: true,
    rating: 4.9,
    reviewsCount: 19,
    badge: 'Brand New',
    createdAt: new Date().toISOString(),
  }
];

export const initialSocialLinks: SocialLink[] = [
  {
    id: 'soc-1',
    platform: 'WhatsApp',
    iconImage: 'https://cdn-icons-png.flaticon.com/512/3670/3670051.png',
    link: 'https://wa.me/919849136933?text=Hello%20Naveen%20Kumar,%20I%20am%20inquiring%20about%20laptop%20sales%20and%20service.',
  },
  {
    id: 'soc-2',
    platform: 'Facebook',
    iconImage: 'https://cdn-icons-png.flaticon.com/512/5968/5968764.png',
    link: 'https://www.facebook.com',
  },
  {
    id: 'soc-3',
    platform: 'Google Maps',
    iconImage: 'https://cdn-icons-png.flaticon.com/512/854/854878.png',
    link: 'https://maps.app.goo.gl/PNR4TWBKFxrMQP2CA',
  },
  {
    id: 'soc-4',
    platform: 'Instagram',
    iconImage: 'https://cdn-icons-png.flaticon.com/512/3955/3955024.png',
    link: 'https://www.instagram.com',
  },
  {
    id: 'soc-5',
    platform: 'YouTube',
    iconImage: 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png',
    link: 'https://www.youtube.com',
  }
];

export const initialQRCode: QRCodeConfig = {
  id: 'qr-1',
  qrImageUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=9849136933@upi%26pn=Naveen%20Kumar%20Electronics%26cu=INR',
  upiId: '9849136933@upi',
  payeeName: 'Naveen Kumar (Sri Naveen Electronics)',
  instructions: 'Scan this QR code using Google Pay, PhonePe, Paytm, or BHIM UPI app. After payment, take a screenshot and upload receipt below.',
  active: true,
};

export const initialDeliverySettings: DeliverySettings = {
  minFreeDeliveryAmount: 500,
  standardDeliveryCharge: 100,
};
