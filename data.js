/* ==========================================================================
   BarraPOS - Seed Data & Default Configuration
   ========================================================================== */

const DEFAULT_QRIS_SVG = (() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="300" viewBox="0 0 260 300">
    <rect width="260" height="300" rx="14" fill="#ffffff" stroke="#d5e5e5" stroke-width="2"/>
    <rect x="0" y="0" width="260" height="48" rx="14" fill="#287f7c"/>
    <rect x="0" y="34" width="260" height="14" fill="#287f7c"/>
    <text x="130" y="30" font-family="Arial,sans-serif" font-size="18" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="2">QRIS</text>
    <text x="130" y="72" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#172626" text-anchor="middle">BARRA COFFEE SHOP</text>
    <text x="130" y="88" font-family="Arial,sans-serif" font-size="10" fill="#5a7070" text-anchor="middle">NMID: ID1026000012345 (DEMO)</text>
    <g transform="translate(50,104)">
      <rect width="160" height="160" fill="#fff"/>
      <rect x="4" y="4" width="44" height="44" fill="#111"/><rect x="10" y="10" width="32" height="32" fill="#fff"/><rect x="16" y="16" width="20" height="20" fill="#111"/>
      <rect x="112" y="4" width="44" height="44" fill="#111"/><rect x="118" y="10" width="32" height="32" fill="#fff"/><rect x="124" y="16" width="20" height="20" fill="#111"/>
      <rect x="4" y="112" width="44" height="44" fill="#111"/><rect x="10" y="118" width="32" height="32" fill="#fff"/><rect x="16" y="124" width="20" height="20" fill="#111"/>
      <rect x="58" y="8" width="8" height="8" fill="#111"/><rect x="74" y="8" width="16" height="8" fill="#111"/><rect x="98" y="8" width="8" height="16" fill="#111"/>
      <rect x="58" y="24" width="16" height="8" fill="#111"/><rect x="82" y="24" width="8" height="16" fill="#111"/>
      <rect x="58" y="40" width="8" height="8" fill="#111"/><rect x="74" y="40" width="8" height="8" fill="#111"/><rect x="98" y="40" width="8" height="8" fill="#111"/>
      <rect x="8" y="58" width="16" height="8" fill="#111"/><rect x="32" y="58" width="8" height="16" fill="#111"/><rect x="48" y="58" width="16" height="8" fill="#111"/><rect x="72" y="58" width="16" height="16" fill="#287f7c"/><rect x="96" y="58" width="8" height="8" fill="#111"/><rect x="112" y="58" width="16" height="8" fill="#111"/><rect x="136" y="58" width="16" height="8" fill="#111"/>
      <rect x="8" y="74" width="8" height="16" fill="#111"/><rect x="24" y="82" width="16" height="8" fill="#111"/><rect x="56" y="74" width="8" height="16" fill="#111"/><rect x="96" y="74" width="16" height="8" fill="#111"/><rect x="120" y="74" width="8" height="16" fill="#111"/><rect x="144" y="74" width="8" height="16" fill="#111"/>
      <rect x="8" y="98" width="24" height="8" fill="#111"/><rect x="40" y="98" width="16" height="8" fill="#111"/><rect x="64" y="90" width="16" height="16" fill="#111"/><rect x="88" y="98" width="16" height="8" fill="#111"/><rect x="112" y="98" width="24" height="8" fill="#111"/><rect x="144" y="98" width="8" height="8" fill="#111"/>
      <rect x="58" y="114" width="16" height="8" fill="#111"/><rect x="82" y="114" width="8" height="16" fill="#111"/><rect x="98" y="114" width="24" height="8" fill="#111"/><rect x="130" y="114" width="22" height="8" fill="#111"/>
      <rect x="58" y="130" width="8" height="22" fill="#111"/><rect x="74" y="138" width="24" height="8" fill="#111"/><rect x="106" y="130" width="16" height="16" fill="#111"/><rect x="130" y="138" width="8" height="14" fill="#111"/><rect x="146" y="130" width="6" height="22" fill="#111"/>
    </g>
    <text x="130" y="284" font-family="Arial,sans-serif" font-size="9.5" fill="#5a7070" text-anchor="middle">Upload QRIS asli Anda di menu Pengaturan</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
})();

function daysAgoIso(days, hour = 10, min = 30) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, min, 0, 0);
  return d.toISOString();
}

function createSeedData() {
  return {
    settings: {
      storeName: 'BarraPOS Coffee Shop',
      legalName: 'PT Barra Kopi Nusantara',
      address: 'Jl. Kemang Raya No. 48, Jakarta Selatan 12730',
      phone: '0812-8899-7766',
      email: 'halo@barracoffee.id',
      npwp: '09.123.456.7-012.000',
      ownerName: 'Raka Pratama',
      taxEnabled: true,
      taxRate: 10,
      receiptFooter: 'Terima kasih telah berkunjung!\nFollow IG @barracoffee.id',
      qrisImage: DEFAULT_QRIS_SVG,
      qrisLh3Url: '',
      bankAccounts: [
        { bank: 'BCA', number: '8420-1122-3344', holder: 'PT Barra Kopi Nusantara' },
        { bank: 'Mandiri', number: '124-00-9876543-2', holder: 'PT Barra Kopi Nusantara' }
      ],
      tableCount: 12,
      driveScriptUrl: '',
      driveFolderId: '',
      spreadsheetId: '1uimzpRgE3BCXFixanFAeF_GuujO96NzGDcH5OVITlgQ',
      autoSyncSheets: true,
      lastSyncAt: '',
      logoImage: '',
      logoLh3Url: '',
      soundEnabled: true,
      labelWidthMm: 50,
      labelHeightMm: 30,
      labelShowLogo: true
    },

    users: [
      { id: 'u1', username: 'admin', password: 'password123', name: 'Raka Pratama', role: 'admin', active: true },
      { id: 'u2', username: 'kasir1', password: 'password123', name: 'Sinta Dewi', role: 'kasir', active: true },
      { id: 'u3', username: 'barista1', password: 'password123', name: 'Dimas Arya', role: 'kasir', active: true }
    ],

    ingredients: [
      { id: 'ing-beans', name: 'Biji Kopi Espresso Blend', unit: 'gram', stock: 4500, minStock: 1000, costPerUnit: 280 },
      { id: 'ing-milk', name: 'Susu Fresh Milk', unit: 'ml', stock: 12000, minStock: 3000, costPerUnit: 22 },
      { id: 'ing-aren', name: 'Sirup Gula Aren Organik', unit: 'ml', stock: 2800, minStock: 600, costPerUnit: 45 },
      { id: 'ing-matcha', name: 'Matcha Ceremonial Powder', unit: 'gram', stock: 680, minStock: 200, costPerUnit: 450 },
      { id: 'ing-cup', name: 'Cup 16oz + Tutup + Sedotan', unit: 'pcs', stock: 340, minStock: 80, costPerUnit: 1200 },
      { id: 'ing-syrup', name: 'Sirup Vanilla / Caramel', unit: 'ml', stock: 950, minStock: 300, costPerUnit: 65 },
      { id: 'ing-croissant', name: 'Dough Butter Croissant', unit: 'pcs', stock: 28, minStock: 10, costPerUnit: 9500 },
      { id: 'ing-cake', name: 'Loyang Chocolate Cake (Slice)', unit: 'slice', stock: 16, minStock: 6, costPerUnit: 12000 }
    ],

    products: [
      {
        id: 'p1', sku: 'KOP-001', name: 'Es Kopi Susu Gula Aren', category: 'Kopi',
        price: 24000, hpp: 10800, stock: 65,
        image: 'assets/kopi-aren.jpg', lh3Url: '',
        description: 'Espresso house blend, fresh milk creamy, dan gula aren organik.',
        recipe: [
          { ingredientId: 'ing-beans', qty: 18 },
          { ingredientId: 'ing-milk', qty: 140 },
          { ingredientId: 'ing-aren', qty: 25 },
          { ingredientId: 'ing-cup', qty: 1 }
        ]
      },
      {
        id: 'p2', sku: 'KOP-002', name: 'Hot Cappuccino', category: 'Kopi',
        price: 28000, hpp: 11200, stock: 50,
        image: 'assets/cappuccino.jpg', lh3Url: '',
        description: 'Double shot espresso dengan microfoam susu lembut & latte art.',
        recipe: [
          { ingredientId: 'ing-beans', qty: 18 },
          { ingredientId: 'ing-milk', qty: 160 }
        ]
      },
      {
        id: 'p3', sku: 'KOP-003', name: 'Iced Americano', category: 'Kopi',
        price: 20000, hpp: 6800, stock: 80,
        image: 'assets/americano.jpg', lh3Url: '',
        description: 'Double espresso dingin dengan crema tebal yang menyegarkan.',
        recipe: [
          { ingredientId: 'ing-beans', qty: 18 },
          { ingredientId: 'ing-cup', qty: 1 }
        ]
      },
      {
        id: 'p4', sku: 'KOP-004', name: 'Caramel Cafe Latte', category: 'Kopi',
        price: 30000, hpp: 12400, stock: 42,
        image: 'assets/cappuccino.jpg', lh3Url: '',
        description: 'Perpaduan latte halus dengan aroma caramel butter manis seimbang.',
        recipe: [
          { ingredientId: 'ing-beans', qty: 18 },
          { ingredientId: 'ing-milk', qty: 170 },
          { ingredientId: 'ing-syrup', qty: 25 },
          { ingredientId: 'ing-cup', qty: 1 }
        ]
      },
      {
        id: 'p5', sku: 'NON-001', name: 'Iced Matcha Latte', category: 'Non-Kopi',
        price: 32000, hpp: 14500, stock: 38,
        image: 'assets/matcha.jpg', lh3Url: '',
        description: 'Ceremonial matcha Uji Jepang dengan susu dingin pilihan.',
        recipe: [
          { ingredientId: 'ing-matcha', qty: 8 },
          { ingredientId: 'ing-milk', qty: 160 },
          { ingredientId: 'ing-cup', qty: 1 }
        ]
      },
      {
        id: 'p6', sku: 'NON-002', name: 'Vanilla Cream Milk', category: 'Non-Kopi',
        price: 22000, hpp: 8200, stock: 45,
        image: 'assets/kopi-aren.jpg', lh3Url: '',
        description: 'Susu segar dingin dengan sentuhan sirup vanilla Madagascar.',
        recipe: [
          { ingredientId: 'ing-milk', qty: 180 },
          { ingredientId: 'ing-syrup', qty: 20 },
          { ingredientId: 'ing-cup', qty: 1 }
        ]
      },
      {
        id: 'p7', sku: 'MKN-001', name: 'Butter Croissant', category: 'Makanan',
        price: 22000, hpp: 9500, stock: 28,
        image: 'assets/croissant.jpg', lh3Url: '',
        description: 'Croissant pastry Prancis renyah berlapis mentega hangat.',
        recipe: [
          { ingredientId: 'ing-croissant', qty: 1 }
        ]
      },
      {
        id: 'p8', sku: 'DST-001', name: 'Dark Chocolate Cake', category: 'Dessert',
        price: 34000, hpp: 12000, stock: 16,
        image: 'assets/cake.jpg', lh3Url: '',
        description: 'Kue coklat fudge 70% dark cocoa lembut dan kaya rasa.',
        recipe: [
          { ingredientId: 'ing-cake', qty: 1 }
        ]
      }
    ],

    members: [
      { id: 'm1', code: 'MBR-001', name: 'Nadia Putri', phone: '081234567890', email: 'nadia@email.com', points: 140, totalSpent: 485000, joinedAt: daysAgoIso(45) },
      { id: 'm2', code: 'MBR-002', name: 'Bima Santoso', phone: '081298765432', email: 'bima@email.com', points: 95, totalSpent: 312000, joinedAt: daysAgoIso(28) },
      { id: 'm3', code: 'MBR-003', name: 'Aulia Rahman', phone: '085611223344', email: 'aulia@email.com', points: 210, totalSpent: 740000, joinedAt: daysAgoIso(62) },
      { id: 'm4', code: 'MBR-004', name: 'Kevin Wijaya', phone: '081355667788', email: 'kevin@email.com', points: 60, totalSpent: 198000, joinedAt: daysAgoIso(12) }
    ],

    promos: [
      { id: 'pr1', code: 'MEMBER10', name: 'Diskon Member 10%', type: 'percent', value: 10, minSpend: 30000, category: 'Semua', active: true, memberOnly: true, desc: 'Khusus member terdaftar, min. belanja Rp30.000' },
      { id: 'pr2', code: 'KOPIHEMAT5K', name: 'Potongan Rp5.000 Kopi', type: 'fixed', value: 5000, minSpend: 40000, category: 'Kopi', active: true, memberOnly: true, desc: 'Hemat Rp5.000 untuk transaksi member min. Rp40.000' },
      { id: 'pr3', code: 'WEEKEND15', name: 'Promo Spesial 15%', type: 'percent', value: 15, minSpend: 75000, category: 'Semua', active: true, memberOnly: true, desc: 'Diskon 15% untuk pesanan member min. Rp75.000' }
    ],

    orders: [
      {
        id: 'ORD-261228-001',
        createdAt: daysAgoIso(0, 9, 15),
        source: 'Customer QR',
        tableNo: 'Meja 03',
        customerName: 'Nadia Putri',
        memberId: 'm1',
        promoCode: 'MEMBER10',
        cashierName: 'Self Order',
        orderNote: 'Tolong disajikan bersamaan',
        status: 'ready',
        paymentMethod: 'QRIS',
        paidAmount: 65340,
        changeAmount: 0,
        items: [
          { productId: 'p1', name: 'Es Kopi Susu Gula Aren', price: 24000, hpp: 10800, qty: 2, note: 'Less sugar' },
          { productId: 'p7', name: 'Butter Croissant', price: 22000, hpp: 9500, qty: 1, note: 'Hangatkan sebentar' }
        ],
        subtotal: 70000,
        discount: 7000,
        tax: 6300,
        total: 69300,
        totalHpp: 31100
      },
      {
        id: 'ORD-261228-002',
        createdAt: daysAgoIso(0, 9, 42),
        source: 'Kasir POS',
        tableNo: 'Takeaway',
        customerName: 'Tamu Walk-in',
        memberId: null,
        promoCode: '',
        cashierName: 'Sinta Dewi',
        orderNote: '',
        status: 'preparing',
        paymentMethod: 'Tunai',
        paidAmount: 100000,
        changeAmount: 34000,
        items: [
          { productId: 'p5', name: 'Iced Matcha Latte', price: 32000, hpp: 14500, qty: 1, note: 'Es normal' },
          { productId: 'p2', name: 'Hot Cappuccino', price: 28000, hpp: 11200, qty: 1, note: 'Extra hot' }
        ],
        subtotal: 60000,
        discount: 0,
        tax: 6000,
        total: 66000,
        totalHpp: 25700
      },
      {
        id: 'ORD-261228-003',
        createdAt: daysAgoIso(0, 10, 5),
        source: 'Customer QR',
        tableNo: 'Meja 07',
        customerName: 'Bima Santoso',
        memberId: 'm2',
        promoCode: '',
        cashierName: 'Self Order',
        orderNote: 'Meja pojok dekat jendela',
        status: 'pending',
        paymentMethod: 'Transfer',
        paidAmount: 59400,
        changeAmount: 0,
        items: [
          { productId: 'p3', name: 'Iced Americano', price: 20000, hpp: 6800, qty: 1, note: 'Tanpa gula' },
          { productId: 'p8', name: 'Dark Chocolate Cake', price: 34000, hpp: 12000, qty: 1, note: '' }
        ],
        subtotal: 54000,
        discount: 0,
        tax: 5400,
        total: 59400,
        totalHpp: 18800
      },
      {
        id: 'ORD-261227-014',
        createdAt: daysAgoIso(1, 14, 20),
        source: 'Kasir POS',
        tableNo: 'Meja 02',
        customerName: 'Aulia Rahman',
        memberId: 'm3',
        promoCode: 'WEEKEND15',
        cashierName: 'Sinta Dewi',
        orderNote: '',
        status: 'completed',
        paymentMethod: 'QRIS',
        paidAmount: 100980,
        changeAmount: 0,
        items: [
          { productId: 'p1', name: 'Es Kopi Susu Gula Aren', price: 24000, hpp: 10800, qty: 2, note: '' },
          { productId: 'p5', name: 'Iced Matcha Latte', price: 32000, hpp: 14500, qty: 1, note: '' },
          { productId: 'p7', name: 'Butter Croissant', price: 22000, hpp: 9500, qty: 1, note: '' }
        ],
        subtotal: 102000,
        discount: 15300,
        tax: 8670,
        total: 95370,
        totalHpp: 45600
      },
      {
        id: 'ORD-261226-009',
        createdAt: daysAgoIso(2, 16, 10),
        source: 'Kasir POS',
        tableNo: 'Meja 05',
        customerName: 'Tamu Walk-in',
        memberId: null,
        promoCode: '',
        cashierName: 'Dimas Arya',
        orderNote: '',
        status: 'completed',
        paymentMethod: 'Tunai',
        paidAmount: 100000,
        changeAmount: 16400,
        items: [
          { productId: 'p2', name: 'Hot Cappuccino', price: 28000, hpp: 11200, qty: 2, note: '' },
          { productId: 'p3', name: 'Iced Americano', price: 20000, hpp: 6800, qty: 1, note: '' }
        ],
        subtotal: 76000,
        discount: 0,
        tax: 7600,
        total: 83600,
        totalHpp: 29200
      },
      {
        id: 'ORD-261225-011',
        createdAt: daysAgoIso(3, 13, 30),
        source: 'Customer QR',
        tableNo: 'Meja 01',
        customerName: 'Kevin Wijaya',
        memberId: 'm4',
        promoCode: 'MEMBER10',
        cashierName: 'Self Order',
        orderNote: '',
        status: 'completed',
        paymentMethod: 'Transfer',
        paidAmount: 85140,
        changeAmount: 0,
        items: [
          { productId: 'p4', name: 'Caramel Cafe Latte', price: 30000, hpp: 12400, qty: 2, note: '' },
          { productId: 'p8', name: 'Dark Chocolate Cake', price: 34000, hpp: 12000, qty: 1, note: '' }
        ],
        subtotal: 94000,
        discount: 9400,
        tax: 8460,
        total: 93060,
        totalHpp: 36800
      }
    ],

    cashflow: [
      { id: 'cf-1', date: daysAgoIso(3, 13, 30), type: 'in', category: 'Penjualan', amount: 93060, method: 'Transfer', refOrderId: 'ORD-261225-011', note: 'Penjualan ORD-261225-011' },
      { id: 'cf-2', date: daysAgoIso(2, 16, 10), type: 'in', category: 'Penjualan', amount: 83600, method: 'Tunai', refOrderId: 'ORD-261226-009', note: 'Penjualan ORD-261226-009' },
      { id: 'cf-3', date: daysAgoIso(1, 14, 20), type: 'in', category: 'Penjualan', amount: 95370, method: 'QRIS', refOrderId: 'ORD-261227-014', note: 'Penjualan ORD-261227-014' },
      { id: 'cf-4', date: daysAgoIso(0, 9, 15), type: 'in', category: 'Penjualan', amount: 69300, method: 'QRIS', refOrderId: 'ORD-261228-001', note: 'Penjualan ORD-261228-001' },
      { id: 'cf-5', date: daysAgoIso(0, 9, 42), type: 'in', category: 'Penjualan', amount: 66000, method: 'Tunai', refOrderId: 'ORD-261228-002', note: 'Penjualan ORD-261228-002' },
      { id: 'cf-6', date: daysAgoIso(0, 10, 5), type: 'in', category: 'Penjualan', amount: 59400, method: 'Transfer', refOrderId: 'ORD-261228-003', note: 'Penjualan ORD-261228-003' },
      { id: 'cf-7', date: daysAgoIso(4, 11, 0), type: 'out', category: 'Listrik & Air', amount: 85000, method: 'Transfer', refOrderId: null, note: 'Token listrik harian & air galon' },
      { id: 'cf-8', date: daysAgoIso(2, 8, 30), type: 'out', category: 'Operasional Umum', amount: 45000, method: 'Tunai', refOrderId: null, note: 'Es batu kristal & tisu bar' },
      { id: 'cf-9', date: daysAgoIso(1, 9, 0), type: 'out', category: 'Bahan Kemasan', amount: 60000, method: 'Tunai', refOrderId: null, note: 'Paper bag takeaway' }
    ],

    voidLogs: [],
    driveUploads: []
  };
}
