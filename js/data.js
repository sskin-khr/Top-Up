// ===== GAMES DATA =====
const GAMES = [
  {
    id: 'mlbb', name: 'Mobile Legends', pub: 'Moonton',
    emoji: '⚔️', image: 'cover-mlbb.png', cat: 'moba', popular: true,
    diamonds: [
      { amt: '11 Diamonds',  price: 3000 },
      { amt: '22 Diamonds',  price: 6000 },
      { amt: '56 Diamonds',  price: 14000, bonus: '+5 Bonus' },
      { amt: '86 Diamonds',  price: 21000 },
      { amt: '172 Diamonds', price: 42000, bonus: '+15 Bonus' },
      { amt: '257 Diamonds', price: 64000 },
      { amt: '344 Diamonds', price: 85000, bonus: '+30 Bonus' },
      { amt: '429 Diamonds', price: 107000 },
      { amt: '514 Diamonds', price: 128000, bonus: '+50 Bonus' },
      { amt: '600 Diamonds', price: 150000 },
      { amt: '706 Diamonds', price: 178000, bonus: '+80 Bonus' },
      { amt: '878 Diamonds', price: 221000 },
    ]
  },
  {
    id: 'freefire', name: 'Free Fire', pub: 'Garena',
    emoji: '🔥', image: 'ff.jpg', cat: 'battle', popular: true,
    diamonds: [
      { amt: '25 Diamonds',   price: 5000 },
      { amt: '50 Diamonds',   price: 10000 },
      { amt: '100 Diamonds',  price: 20000, bonus: '+10 Bonus' },
      { amt: '310 Diamonds',  price: 60000 },
      { amt: '520 Diamonds',  price: 100000, bonus: '+50 Bonus' },
      { amt: '1060 Diamonds', price: 200000, bonus: '+100 Bonus' },
      { amt: '2180 Diamonds', price: 400000, bonus: '+200 Bonus' },
    ]
  },
  {
    id: 'pubg', name: 'PUBG Mobile', pub: 'Tencent',
    emoji: '🎯', image: 'pubgm.jpg', cat: 'fps', popular: true,
    diamonds: [
      { amt: '60 UC',   price: 14000 },
      { amt: '120 UC',  price: 28000 },
      { amt: '325 UC',  price: 73000,  bonus: '+25 Bonus' },
      { amt: '660 UC',  price: 148000 },
      { amt: '1800 UC', price: 400000, bonus: '+200 Bonus' },
      { amt: '3850 UC', price: 850000, bonus: '+500 Bonus' },
    ]
  },
  {
    id: 'valorant', name: 'Valorant', pub: 'Riot Games',
    emoji: '🎮', image: 'valorant.jpg', cat: 'fps', popular: false,
    diamonds: [
      { amt: '475 VP',   price: 50000 },
      { amt: '1000 VP',  price: 100000, bonus: '+50 Bonus' },
      { amt: '2050 VP',  price: 200000, bonus: '+150 Bonus' },
      { amt: '3650 VP',  price: 350000, bonus: '+350 Bonus' },
      { amt: '5350 VP',  price: 500000, bonus: '+650 Bonus' },
      { amt: '11000 VP', price: 1000000, bonus: '+1500 Bonus' },
    ]
  },
  {
    id: 'genshin', name: 'Genshin Impact', pub: 'HoYoverse',
    emoji: '🌟', image: 'GenshinImpact.jpg', cat: 'rpg', popular: true,
    diamonds: [
      { amt: '60 Genesis',   price: 15000 },
      { amt: '300 Genesis',  price: 75000,   bonus: '+30 Bonus' },
      { amt: '980 Genesis',  price: 240000,  bonus: '+110 Bonus' },
      { amt: '1980 Genesis', price: 490000,  bonus: '+260 Bonus' },
      { amt: '3280 Genesis', price: 815000,  bonus: '+600 Bonus' },
      { amt: '6480 Genesis', price: 1590000, bonus: '+1600 Bonus' },
    ]
  },
  {
    id: 'honkai', name: 'Honkai: Star Rail', pub: 'HoYoverse',
    emoji: '🚀', image: 'honkai.webp', cat: 'rpg', popular: false,
    diamonds: [
      { amt: '60 Oneiric',   price: 15000 },
      { amt: '300 Oneiric',  price: 75000,   bonus: '+30 Bonus' },
      { amt: '980 Oneiric',  price: 240000,  bonus: '+110 Bonus' },
      { amt: '1980 Oneiric', price: 490000,  bonus: '+260 Bonus' },
      { amt: '3280 Oneiric', price: 815000,  bonus: '+600 Bonus' },
      { amt: '6480 Oneiric', price: 1590000, bonus: '+1600 Bonus' },
    ]
  },
  {
    id: 'arena', name: 'Arena of Valor', pub: 'TiMi Studio',
    emoji: '🏆', image: 'aov.jpg', cat: 'moba', popular: false,
    diamonds: [
      { amt: '50 Vouchers',   price: 7000 },
      { amt: '100 Vouchers',  price: 14000 },
      { amt: '300 Vouchers',  price: 42000,  bonus: '+20 Bonus' },
      { amt: '600 Vouchers',  price: 84000,  bonus: '+50 Bonus' },
      { amt: '1000 Vouchers', price: 140000, bonus: '+100 Bonus' },
    ]
  },
  {
    id: 'cod', name: 'Call of Duty Mobile', pub: 'Activision',
    emoji: '💣', image: 'codm.jpg', cat: 'fps', popular: true,
    diamonds: [
      { amt: '80 CP',   price: 14000 },
      { amt: '420 CP',  price: 73000,  bonus: '+20 Bonus' },
      { amt: '880 CP',  price: 148000, bonus: '+60 Bonus' },
      { amt: '2240 CP', price: 373000, bonus: '+200 Bonus' },
      { amt: '4640 CP', price: 748000, bonus: '+500 Bonus' },
    ]
  },
  {
    id: 'wuwa', name: 'Wuthering Waves', pub: 'Kuro Games',
    emoji: '⚡', image: 'wuwa.jpg', cat: 'rpg', popular: false,
    diamonds: [
      { amt: '60 Astrite',   price: 15000 },
      { amt: '300 Astrite',  price: 75000,  bonus: '+30 Bonus' },
      { amt: '980 Astrite',  price: 240000 },
      { amt: '1980 Astrite', price: 490000, bonus: '+260 Bonus' },
      { amt: '3280 Astrite', price: 815000, bonus: '+600 Bonus' },
    ]
  },
  {
    id: 'stumble', name: 'Stumble Guys', pub: 'Scopely',
    emoji: '🎪', image: 'stumble.jpg', cat: 'battle', popular: false,
    diamonds: [
      { amt: '85 Gems',   price: 14000 },
      { amt: '170 Gems',  price: 28000 },
      { amt: '450 Gems',  price: 70000,  bonus: '+50 Bonus' },
      { amt: '935 Gems',  price: 140000, bonus: '+115 Bonus' },
      { amt: '1950 Gems', price: 280000, bonus: '+250 Bonus' },
    ]
  },
];

// ===== DISCOUNT DATA =====
const DISCOUNTS = [
  { pct: '10%', desc: 'All game top-ups',    code: 'LGS10',     exp: '31 Dec 2025' },
  { pct: '15%', desc: 'First purchase bonus', code: 'NEWBIE15',  exp: '30 Nov 2025' },
  { pct: '20%', desc: 'Weekend special',      code: 'WEEKEND20', exp: 'Every Sunday' },
  { pct: '5%',  desc: 'Dana payment discount',code: 'DANA5',     exp: '31 Jan 2026' },
  { pct: '25%', desc: 'Flash sale discount',  code: 'FLASH25',   exp: 'Limited time' },
  { pct: '30%', desc: 'VIP member exclusive', code: 'VIP30',     exp: '31 Dec 2026' },
  { pct: '12%', desc: 'GoPay special offer',  code: 'GOPAY12',   exp: '31 Mar 2026' },
  { pct: '18%', desc: 'ShopeePay bonus',      code: 'SHOPEE18',  exp: '30 Apr 2026' },
  { pct: '8%',  desc: 'Bank transfer fee waiver', code: 'BANK8', exp: '31 May 2026' },
  { pct: '35%', desc: 'Seasonal promotion',   code: 'SEASON35',  exp: '31 Dec 2026' },
  { pct: '22%', desc: 'Referral bonus',       code: 'REFERRAL22',exp: 'Unlimited' },
  { pct: '7%',  desc: 'Loyalty reward',       code: 'LOYALTY7',  exp: '31 Dec 2027' },
];