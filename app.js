/* ==========================================================================
   BarraPOS - Complete Client-Side Engine
   ========================================================================== */

const STORAGE_KEY = 'barrapos_db_v1';
const SESSION_KEY = 'barrapos_session_v1';

// Minimal crisp SVG icon helper
const ICONS = {
  coffee: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
  dashboard: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
  pos: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 15h0M2 9.5h20"/></svg>',
  orders: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/></svg>',
  box: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
  report: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>',
  tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>',
  void: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="m14.5 9.5-5 5"/><path d="m9.5 9.5 5 5"/></svg>',
  users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
  logout: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
  printer: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  cart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
  qr: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M20 14v7h-3"/><path d="M14 20h1"/></svg>',
  upload: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>'
};

const CATEGORIES = ['Semua', 'Kopi', 'Non-Kopi', 'Makanan', 'Dessert'];
const STATUS_MAP = {
  pending: { label: 'Menunggu', badge: 'badge-warning', step: 0 },
  preparing: { label: 'Sedang Dibuat', badge: 'badge-info', step: 1 },
  ready: { label: 'Siap Disajikan', badge: 'badge-teal', step: 2 },
  completed: { label: 'Selesai', badge: 'badge-success', step: 3 },
  void: { label: 'Dibatalkan (Void)', badge: 'badge-danger', step: -1 }
};

// Runtime State
let db = loadDb();
let session = loadSession();
let ui = {
  authMode: 'customer',
  selectedTable: detectTableFromUrl() || 'Meja 01',
  route: 'dashboard',
  customerTab: 'menu', // 'menu' | 'track'
  customerTrackQuery: '',
  menuCategory: 'Semua',
  menuSearch: '',
  posCategory: 'Semua',
  posSearch: '',
  posTable: 'Meja 01',
  posCustomerName: '',
  posMemberId: null,
  posPromoCode: '',
  posOrderNote: '',
  posCart: [],
  custCart: [],
  custMemberId: null,
  custPromoCode: '',
  custCustomerName: '',
  custOrderNote: '',
  inventoryTab: 'products', // 'products' | 'ingredients' | 'qr'
  memberTab: 'members', // 'members' | 'promos'
  orderFilter: 'all',
  cfFilterType: 'all',
  cfFilterMonth: '',
  reportPeriod: 'month', // 'today' | 'month' | 'all' | 'custom'
  reportStart: '',
  reportEnd: ''
};

// ==========================================================================
// Persistence & Sync
// ==========================================================================
function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.products && parsed.users) {
        parsed.settings = parsed.settings || {};
        if (!parsed.settings.spreadsheetId) parsed.settings.spreadsheetId = '1uimzpRgE3BCXFixanFAeF_GuujO96NzGDcH5OVITlgQ';
        if (typeof parsed.settings.autoSyncSheets !== 'boolean') parsed.settings.autoSyncSheets = true;
        if (typeof parsed.settings.soundEnabled !== 'boolean') parsed.settings.soundEnabled = true;
        if (!parsed.settings.labelWidthMm) parsed.settings.labelWidthMm = 50;
        if (!parsed.settings.labelHeightMm) parsed.settings.labelHeightMm = 30;
        if (typeof parsed.settings.labelShowLogo !== 'boolean') parsed.settings.labelShowLogo = true;
        return parsed;
      }
    }
  } catch (e) { /* ignore */ }
  const seed = createSeedData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  return seed;
}

let syncTimer = null;
function saveDb(skipRemoteSync = false) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  if (!skipRemoteSync && db.settings?.driveScriptUrl && db.settings?.autoSyncSheets) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { syncPushToSheets(true); }, 1200);
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function saveSession(s) {
  session = s;
  if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  else localStorage.removeItem(SESSION_KEY);
}

window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY && e.newValue) {
    const prevIds = new Set((db.orders || []).map(o => o.id));
    const nextDb = JSON.parse(e.newValue);
    const newQrOrders = (nextDb.orders || []).filter(o => !prevIds.has(o.id) && o.source === 'Customer QR');
    db = nextDb;
    renderApp();
    if (newQrOrders.length > 0 && session?.mode === 'staff') {
      playSound('order');
      toast(`🔔 Order QR baru dari ${newQrOrders[0].tableNo} (${newQrOrders[0].id})!`, 'warning');
    }
  }
});

// ==========================================================================
// Helpers
// ==========================================================================
function detectTableFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const meja = params.get('meja');
  if (!meja) return null;
  const num = parseInt(meja, 10);
  if (!isNaN(num) && num > 0) return `Meja ${String(num).padStart(2, '0')}`;
  return meja;
}

function fmtRp(n) {
  const val = Math.round(Number(n) || 0);
  const sign = val < 0 ? '-' : '';
  return sign + 'Rp' + Math.abs(val).toLocaleString('id-ID');
}

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function fmtDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) +
    ' ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function isSameDay(isoA, dateB) {
  const a = new Date(isoA);
  return a.getFullYear() === dateB.getFullYear() &&
    a.getMonth() === dateB.getMonth() &&
    a.getDate() === dateB.getDate();
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function prodImg(p) {
  if (!p) return 'assets/cappuccino.jpg';
  return p.lh3Url || p.image || 'assets/cappuccino.jpg';
}

function genOrderId() {
  const d = new Date();
  const y = String(d.getFullYear()).slice(-2);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const seq = String(db.orders.filter(o => isSameDay(o.createdAt, d)).length + 1).padStart(3, '0');
  return `ORD-${y}${m}${day}-${seq}`;
}

function toast(msg, type = 'default') {
  const box = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 3200);
}

function openModal(html, sizeClass = '') {
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-overlay" id="active-modal-overlay">
    <div class="modal ${sizeClass}">${html}</div>
  </div>`;
  document.getElementById('active-modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'active-modal-overlay') closeModal();
  });
}

function closeModal() {
  document.getElementById('modal-root').innerHTML = '';
}

function copyText(text, label = 'Teks') {
  navigator.clipboard?.writeText(text).then(
    () => toast(`${label} berhasil disalin`, 'success'),
    () => toast('Gagal menyalin otomatis, silakan salin manual', 'warning')
  );
}

// Calculate cart totals with member promo & tax
function calcCartTotals(cart, memberId, promoCode) {
  let subtotal = 0;
  let totalHpp = 0;
  cart.forEach(item => {
    const p = db.products.find(x => x.id === item.productId);
    const price = p ? p.price : item.price;
    const hpp = p ? p.hpp : item.hpp;
    subtotal += price * item.qty;
    totalHpp += hpp * item.qty;
  });

  let discount = 0;
  let appliedPromo = null;
  if (memberId && promoCode) {
    const promo = db.promos.find(pr => pr.code.toUpperCase() === promoCode.toUpperCase() && pr.active);
    if (promo && subtotal >= promo.minSpend) {
      let eligible = subtotal;
      if (promo.category && promo.category !== 'Semua') {
        eligible = cart.reduce((acc, it) => {
          const p = db.products.find(x => x.id === it.productId);
          return p && p.category === promo.category ? acc + p.price * it.qty : acc;
        }, 0);
      }
      if (eligible > 0) {
        discount = promo.type === 'percent' ? Math.round(eligible * promo.value / 100) : Math.min(promo.value, eligible);
        appliedPromo = promo;
      }
    }
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const tax = db.settings.taxEnabled ? Math.round(afterDiscount * (db.settings.taxRate / 100)) : 0;
  const total = afterDiscount + tax;
  return { subtotal, discount, tax, total, totalHpp, appliedPromo };
}

// Inventory Deduction & Restoration
function deductStockForOrder(items) {
  items.forEach(it => {
    const p = db.products.find(x => x.id === it.productId);
    if (!p) return;
    p.stock = Math.max(0, p.stock - it.qty);
    if (Array.isArray(p.recipe)) {
      p.recipe.forEach(r => {
        const ing = db.ingredients.find(i => i.id === r.ingredientId);
        if (ing) ing.stock = Math.max(0, +(ing.stock - r.qty * it.qty).toFixed(2));
      });
    }
  });
}

function restoreStockForOrder(items) {
  items.forEach(it => {
    const p = db.products.find(x => x.id === it.productId);
    if (!p) return;
    p.stock = p.stock + it.qty;
    if (Array.isArray(p.recipe)) {
      p.recipe.forEach(r => {
        const ing = db.ingredients.find(i => i.id === r.ingredientId);
        if (ing) ing.stock = +(ing.stock + r.qty * it.qty).toFixed(2);
      });
    }
  });
}

// Google Drive Auto Upload Helper (Apps Script Web App -> lh3 URL)
async function uploadImageToDrive(file, prefix = 'barrapos') {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const cleanName = `${prefix}_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
  const scriptUrl = (db.settings.driveScriptUrl || '').trim();

  if (scriptUrl) {
    try {
      const resp = await fetch(scriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'upload',
          filename: cleanName,
          mimeType: file.type || 'image/jpeg',
          data: dataUrl,
          folderId: db.settings.driveFolderId || '',
          spreadsheetId: db.settings.spreadsheetId || ''
        })
      });
      const json = await resp.json();
      if (json.success && json.lh3Url) {
        db.driveUploads.unshift({
          name: cleanName,
          lh3Url: json.lh3Url,
          fileId: json.fileId,
          uploadedAt: new Date().toISOString(),
          mode: 'Google Drive Live'
        });
        saveDb(true);
        return { image: json.lh3Url, lh3Url: json.lh3Url, live: true };
      }
      throw new Error(json.error || 'Respons upload tidak valid');
    } catch (err) {
      toast('Upload Drive gagal, gambar disimpan lokal sementara: ' + err.message, 'warning');
    }
  }

  // Local fallback preview (disimpan di browser & bisa langsung diganti ketika GAS terhubung)
  const fakeId = 'LOCAL_' + Math.random().toString(36).slice(2, 12);
  db.driveUploads.unshift({
    name: cleanName,
    lh3Url: `https://lh3.googleusercontent.com/d/${fakeId} (mode lokal)`,
    fileId: fakeId,
    uploadedAt: new Date().toISOString(),
    mode: 'Lokal (Belum Konek GAS)'
  });
  saveDb();
  return { image: dataUrl, lh3Url: '', live: false };
}

// ==========================================================================
// Main Render Dispatcher
// ==========================================================================
function renderApp() {
  const authEl = document.getElementById('auth-screen');
  const custEl = document.getElementById('customer-app');
  const staffEl = document.getElementById('staff-app');

  if (!session) {
    authEl.classList.remove('hidden');
    custEl.classList.add('hidden');
    staffEl.classList.add('hidden');
    renderAuthScreen();
    return;
  }

  if (session.mode === 'customer') {
    authEl.classList.add('hidden');
    custEl.classList.remove('hidden');
    staffEl.classList.add('hidden');
    renderCustomerApp();
    return;
  }

  authEl.classList.add('hidden');
  custEl.classList.add('hidden');
  staffEl.classList.remove('hidden');
  renderStaffShell();
}

// ==========================================================================
// 1. AUTH SCREEN (Customer Mode + Admin/Kasir Login)
// ==========================================================================
function renderAuthScreen() {
  const el = document.getElementById('auth-screen');
  const tables = Array.from({ length: Math.min(db.settings.tableCount || 12, 12) }, (_, i) => `Meja ${String(i + 1).padStart(2, '0')}`);

  el.innerHTML = `
    <div class="auth-shell">
      <div class="auth-brand">
        <div>
          <div class="brand-logo">
            <div class="brand-logo-mark">${renderBrandLogoInner()}</div>
            <div class="brand-logo-text">${esc(db.settings.storeName || 'BarraPOS')}</div>
          </div>
          <h1>Order Mandiri Meja &amp; POS Kasir Modern dalam Satu Aplikasi.</h1>
          <p>Dirancang ringan untuk HP, nyaman di Tablet kasir, dan lengkap dengan dashboard monitoring serta laporan laba rugi PDF untuk Laptop Owner.</p>
          <div class="auth-highlights">
            <div class="auth-highlight-item">✓ Self-order barcode meja + live tracking pesanan</div>
            <div class="auth-highlight-item">✓ Stok produk, HPP, resep bahan baku &amp; Void otomatis</div>
            <div class="auth-highlight-item">✓ Cashflow, QRIS, Transfer, Struk &amp; PDF Laba Rugi</div>
            <div class="auth-highlight-item">✓ Auto-upload foto produk ke Google Drive (lh3)</div>
          </div>
        </div>
        <div style="font-size:12px;opacity:.75;margin-top:26px;position:relative;z-index:1;">
          ${esc(db.settings.address)}
        </div>
      </div>

      <div class="auth-panel">
        <div class="mode-tabs">
          <button class="mode-tab ${ui.authMode === 'customer' ? 'active' : ''}" onclick="setAuthMode('customer')">Customer Mode</button>
          <button class="mode-tab ${ui.authMode === 'staff' ? 'active' : ''}" onclick="setAuthMode('staff')">Login Admin / Kasir</button>
        </div>

        ${ui.authMode === 'customer' ? `
          <div>
            <h2 style="font-size:19px;font-weight:800;margin-bottom:4px;">Selamat Datang di BarraPOS</h2>
            <p class="text-secondary" style="font-size:13px;margin-bottom:16px;">Pilih nomor meja Anda atau scan QR meja untuk mulai memesan langsung.</p>
            <div class="table-quick-grid">
              ${tables.map(t => `<button class="table-chip ${ui.selectedTable === t ? 'active' : ''}" onclick="selectAuthTable('${t}')">${t}</button>`).join('')}
            </div>
            <button class="table-chip ${ui.selectedTable === 'Takeaway' ? 'active' : ''}" style="width:100%;margin-bottom:16px;" onclick="selectAuthTable('Takeaway')">Takeaway / Bawa Pulang</button>
            <div class="field">
              <label>Nama Anda (Opsional)</label>
              <input class="input" id="cust-entry-name" placeholder="Contoh: Nadia" value="${esc(ui.custCustomerName)}" />
            </div>
            <button class="btn btn-primary btn-lg btn-block" onclick="enterCustomerMode()">Mulai Pesan (${esc(ui.selectedTable)})</button>
            <button class="btn btn-secondary btn-block" style="margin-top:10px;" onclick="enterCustomerMode('track')">Cek Tracking Pesanan Saya</button>
          </div>
        ` : `
          <form onsubmit="handleStaffLogin(event)">
            <h2 style="font-size:19px;font-weight:800;margin-bottom:4px;">Masuk Staff BarraPOS</h2>
            <p class="text-secondary" style="font-size:13px;margin-bottom:18px;">Gunakan ID Karyawan dan password yang dikelola oleh Admin.</p>
            <div class="field">
              <label>ID Karyawan / Username</label>
              <input class="input" id="login-user" required placeholder="Contoh: admin" autocomplete="username" />
            </div>
            <div class="field">
              <label>Password</label>
              <input class="input" id="login-pass" type="password" required placeholder="Masukkan password" autocomplete="current-password" />
            </div>
            <button type="submit" class="btn btn-primary btn-lg btn-block">Masuk ke Sistem</button>
            <div class="demo-creds">
              <strong>Akun Demo Siap Pakai (klik untuk isi otomatis):</strong>
              <div class="demo-cred-btns">
                <button type="button" class="btn btn-secondary btn-sm" onclick="fillDemoLogin('admin','password123')">Admin / Owner</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="fillDemoLogin('kasir1','password123')">Kasir (Sinta)</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="fillDemoLogin('barista1','password123')">Kasir (Dimas)</button>
              </div>
            </div>
          </form>
        `}
      </div>
    </div>
  `;
}

function setAuthMode(mode) { ui.authMode = mode; renderAuthScreen(); }
function selectAuthTable(t) { ui.selectedTable = t; renderAuthScreen(); }
function fillDemoLogin(u, p) {
  document.getElementById('login-user').value = u;
  document.getElementById('login-pass').value = p;
}
function enterCustomerMode(tab = 'menu') {
  const nameInput = document.getElementById('cust-entry-name');
  if (nameInput) ui.custCustomerName = nameInput.value.trim();
  ui.customerTab = tab;
  saveSession({ mode: 'customer', tableNo: ui.selectedTable });
  renderApp();
}
function handleStaffLogin(e) {
  e.preventDefault();
  const u = document.getElementById('login-user').value.trim();
  const p = document.getElementById('login-pass').value;
  const user = db.users.find(x => x.username.toLowerCase() === u.toLowerCase() && x.password === p);
  if (!user) return toast('ID Karyawan atau password salah!', 'error');
  if (!user.active) return toast('Akun karyawan ini sedang dinonaktifkan oleh Admin.', 'warning');
  saveSession({ mode: 'staff', userId: user.id, username: user.username, name: user.name, role: user.role });
  ui.route = user.role === 'admin' ? 'dashboard' : 'pos';
  toast(`Selamat datang, ${user.name}!`, 'success');
  renderApp();
}
function logout() {
  saveSession(null);
  renderApp();
}

// ==========================================================================
// 2. CUSTOMER MODE (Self-Order + Table Selector + Tracking)
// ==========================================================================
function renderCustomerApp() {
  const el = document.getElementById('customer-app');
  const activeCount = ui.custCart.reduce((s, i) => s + i.qty, 0);
  const totals = calcCartTotals(ui.custCart, ui.custMemberId, ui.custPromoCode);
  const member = db.members.find(m => m.id === ui.custMemberId);

  const filteredProducts = db.products.filter(p => {
    const matchCat = ui.menuCategory === 'Semua' || p.category === ui.menuCategory;
    const matchQ = !ui.menuSearch || p.name.toLowerCase().includes(ui.menuSearch.toLowerCase());
    return matchCat && matchQ;
  });

  el.innerHTML = `
    <header class="customer-header">
      <div class="customer-header-inner">
        <div class="brand-logo" style="gap:10px;">
          <div class="brand-logo-mark" style="width:36px;height:36px;border-radius:10px;">${ICONS.coffee}</div>
          <div>
            <div style="font-weight:800;font-size:16px;line-height:1.1;">${esc(db.settings.storeName)}</div>
            <div style="font-size:11.5px;opacity:.9;">Self Order • <strong>${esc(session.tableNo || ui.selectedTable)}</strong></div>
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button class="btn btn-sm" style="background:rgba(255,255,255,.18);color:#fff;" onclick="switchCustTab('${ui.customerTab === 'menu' ? 'track' : 'menu'}')">
            ${ui.customerTab === 'menu' ? 'Tracking' : 'Lihat Menu'}
          </button>
          <button class="btn btn-sm" style="background:rgba(255,255,255,.12);color:#fff;" onclick="logout()" title="Ganti Meja / Keluar">${ICONS.logout}</button>
        </div>
      </div>
    </header>

    <main class="customer-main">
      ${ui.customerTab === 'menu' ? `
        <div class="promo-banner">
          <div>
            <div style="font-size:12px;font-weight:700;opacity:.88;text-transform:uppercase;letter-spacing:.05em;">Promo Khusus Member</div>
            <div style="font-size:18px;font-weight:800;margin-top:3px;">Hemat hingga 15% + kumpulkan poin setiap order!</div>
            <div style="font-size:12.5px;opacity:.9;margin-top:2px;">
              ${member ? `Member aktif: <strong>${esc(member.name)}</strong> (${member.points} poin)` : 'Masukkan kode/no. HP member untuk nikmati diskon otomatis.'}
            </div>
          </div>
          <button class="btn btn-sm" style="background:#fff;color:var(--teal-700);" onclick="openMemberLookupModal('customer')">
            ${member ? 'Ganti Member' : 'Pakai Member'}
          </button>
        </div>

        <div class="menu-toolbar">
          <div class="pill-bar">
            ${CATEGORIES.map(c => `<button class="pill ${ui.menuCategory === c ? 'active' : ''}" onclick="ui.menuCategory='${c}';renderCustomerApp()">${c}</button>`).join('')}
          </div>
          <div class="search-box">
            ${ICONS.search}
            <input class="input" placeholder="Cari kopi atau makanan..." value="${esc(ui.menuSearch)}" oninput="ui.menuSearch=this.value;renderCustomerApp()" />
          </div>
        </div>

        <div class="product-grid">
          ${filteredProducts.map(p => `
            <div class="product-card ${p.stock <= 0 ? 'out-of-stock' : ''}" onclick="${p.stock > 0 ? `addToCustCart('${p.id}')` : ''}">
              <div class="product-img-wrap">
                <img src="${esc(prodImg(p))}" alt="${esc(p.name)}" />
                <span class="product-stock-badge">${p.stock > 0 ? `Stok ${p.stock}` : 'Habis'}</span>
              </div>
              <div class="product-body">
                <div>
                  <div class="product-name">${esc(p.name)}</div>
                  <div class="product-cat">${esc(p.category)}</div>
                </div>
                <div class="product-foot">
                  <div class="product-price">${fmtRp(p.price)}</div>
                  <button type="button" class="add-circle" ${p.stock <= 0 ? 'disabled' : ''}>+</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : renderCustomerTrackingHtml()}
    </main>

    ${ui.customerTab === 'menu' && activeCount > 0 ? `
      <div class="sticky-cart-bar" onclick="openCustomerCartModal()">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="background:rgba(255,255,255,.22);padding:6px 10px;border-radius:10px;font-weight:800;">${activeCount} item</span>
          <div>
            <div style="font-size:12px;opacity:.9;">Lihat Keranjang • ${esc(session.tableNo)}</div>
            <div style="font-size:16px;font-weight:800;">${fmtRp(totals.total)}</div>
          </div>
        </div>
        <span style="font-weight:700;font-size:13.5px;">Checkout →</span>
      </div>
    ` : ''}
  `;
}

function switchCustTab(tab) {
  ui.customerTab = tab;
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderCustomerApp();
}

function addToCustCart(productId) {
  const p = db.products.find(x => x.id === productId);
  if (!p || p.stock <= 0) return toast('Stok produk habis', 'warning');
  const existing = ui.custCart.find(i => i.productId === productId);
  if (existing) {
    if (existing.qty >= p.stock) return toast(`Stok tersisa ${p.stock}`, 'warning');
    existing.qty += 1;
  } else {
    ui.custCart.push({ productId: p.id, name: p.name, price: p.price, hpp: p.hpp, qty: 1, note: '' });
  }
  toast(`${p.name} masuk keranjang`, 'success');
  renderCustomerApp();
}

function openCustomerCartModal() {
  const totals = calcCartTotals(ui.custCart, ui.custMemberId, ui.custPromoCode);
  const member = db.members.find(m => m.id === ui.custMemberId);
  const activePromos = db.promos.filter(pr => pr.active);

  openModal(`
    <div class="modal-header">
      <h3>Keranjang Anda • ${esc(session.tableNo)}</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      ${ui.custCart.map((it, idx) => {
        const p = db.products.find(x => x.id === it.productId);
        return `
          <div class="cart-item" style="margin-bottom:10px;">
            <img class="cart-item-img" src="${esc(prodImg(p))}" alt="" />
            <div>
              <h4>${esc(it.name)}</h4>
              <div class="cart-item-price">${fmtRp(it.price * it.qty)}</div>
              <input class="cart-item-note" placeholder="Catatan item (cth: less sugar, es sedikit)" value="${esc(it.note)}"
                onchange="ui.custCart[${idx}].note=this.value" />
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
              <div class="qty-stepper">
                <button class="qty-btn" onclick="updateCustQty(${idx},-1)">−</button>
                <span class="qty-val">${it.qty}</span>
                <button class="qty-btn" onclick="updateCustQty(${idx},1)">+</button>
              </div>
              <button class="btn btn-ghost btn-sm" style="padding:3px 6px;color:var(--danger);" onclick="removeCustItem(${idx})">${ICONS.trash}</button>
            </div>
          </div>
        `;
      }).join('')}

      <div class="form-grid-2" style="margin-top:12px;">
        <div class="field">
          <label>Nama Pemesan</label>
          <input class="input" value="${esc(ui.custCustomerName)}" placeholder="Nama Anda" oninput="ui.custCustomerName=this.value" />
        </div>
        <div class="field">
          <label>Akun Member</label>
          <button type="button" class="btn btn-secondary btn-block" onclick="openMemberLookupModal('customer')">
            ${member ? `${esc(member.name)} ✓` : 'Masukkan Member'}
          </button>
        </div>
      </div>

      ${member ? `
        <div class="field">
          <label>Promo Khusus Member</label>
          <select class="select" onchange="ui.custPromoCode=this.value;openCustomerCartModal()">
            <option value="">-- Pilih Promo Member --</option>
            ${activePromos.map(pr => `<option value="${esc(pr.code)}" ${ui.custPromoCode === pr.code ? 'selected' : ''}>${esc(pr.name)} (${esc(pr.code)} - Min. ${fmtRp(pr.minSpend)})</option>`).join('')}
          </select>
        </div>
      ` : ''}

      <div class="field">
        <label>Catatan Pesanan Keseluruhan</label>
        <textarea class="textarea" placeholder="Contoh: Antar bersamaan, meja dekat colokan..." oninput="ui.custOrderNote=this.value">${esc(ui.custOrderNote)}</textarea>
      </div>

      <div style="background:var(--bg-subtle);padding:12px 14px;border-radius:12px;border:1px solid var(--border-color);">
        <div class="summary-row"><span>Subtotal</span><span>${fmtRp(totals.subtotal)}</span></div>
        ${totals.discount > 0 ? `<div class="summary-row text-success"><span>Diskon Member (${esc(totals.appliedPromo?.code)})</span><span>-${fmtRp(totals.discount)}</span></div>` : ''}
        ${db.settings.taxEnabled ? `<div class="summary-row"><span>Pajak (${db.settings.taxRate}%)</span><span>${fmtRp(totals.tax)}</span></div>` : ''}
        <div class="summary-row total"><span>Total Bayar</span><span>${fmtRp(totals.total)}</span></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Tambah Menu</button>
      <button class="btn btn-primary" onclick="openPaymentModal('customer')">Pilih Pembayaran (${fmtRp(totals.total)})</button>
    </div>
  `);
}

function updateCustQty(idx, delta) {
  const it = ui.custCart[idx];
  const p = db.products.find(x => x.id === it.productId);
  const next = it.qty + delta;
  if (next <= 0) ui.custCart.splice(idx, 1);
  else if (p && next > p.stock) return toast(`Stok tersisa ${p.stock}`, 'warning');
  else it.qty = next;
  if (ui.custCart.length === 0) closeModal();
  else openCustomerCartModal();
  renderCustomerApp();
}

function removeCustItem(idx) {
  ui.custCart.splice(idx, 1);
  if (ui.custCart.length === 0) closeModal();
  else openCustomerCartModal();
  renderCustomerApp();
}

function renderCustomerTrackingHtml() {
  const q = ui.customerTrackQuery.trim().toLowerCase();
  const orders = db.orders
    .filter(o => {
      if (!q) return o.tableNo === session.tableNo || o.source === 'Customer QR';
      return o.id.toLowerCase().includes(q) || o.tableNo.toLowerCase().includes(q) || (o.customerName || '').toLowerCase().includes(q);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8);

  const steps = ['Menunggu', 'Sedang Dibuat', 'Siap Disajikan', 'Selesai'];

  return `
    <div class="card" style="margin-bottom:16px;">
      <div class="card-header" style="margin-bottom:10px;">
        <h2 class="card-title" style="font-size:18px;">Tracking Status Pesanan</h2>
        <span class="badge badge-teal">Update Otomatis</span>
      </div>
      <div class="search-box" style="max-width:420px;">
        ${ICONS.search}
        <input class="input" placeholder="Cari ID Order (mis: ORD-...) atau nomor meja..." value="${esc(ui.customerTrackQuery)}" oninput="ui.customerTrackQuery=this.value;renderCustomerApp()" />
      </div>
    </div>

    ${orders.length === 0 ? `<div class="card empty-state"><p>Belum ada pesanan yang cocok untuk dilacak.</p></div>` : ''}
    ${orders.map(o => {
      const st = STATUS_MAP[o.status] || STATUS_MAP.pending;
      return `
        <div class="tracker-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
            <div>
              <div style="font-weight:800;font-size:16px;">${esc(o.id)} • ${esc(o.tableNo)}</div>
              <div class="muted" style="font-size:12px;">${fmtDateTime(o.createdAt)} • ${esc(o.customerName || 'Tamu')} • ${esc(o.paymentMethod)}</div>
            </div>
            <span class="badge ${st.badge}">${st.label}</span>
          </div>

          ${o.status === 'void' ? `
            <div style="margin-top:14px;padding:12px;background:var(--danger-bg);color:var(--danger);border-radius:10px;font-size:13px;">
              Pesanan ini telah dibatalkan (Void). ${esc(o.voidReason || '')}
            </div>
          ` : `
            <div class="stepper">
              ${steps.map((lbl, i) => `
                <div class="step-node ${i < st.step ? 'done' : i === st.step ? 'current' : ''}">
                  <div class="step-circle">${i < st.step ? '✓' : i + 1}</div>
                  <div class="step-label">${lbl}</div>
                </div>
              `).join('')}
            </div>
          `}

          <div style="border-top:1px solid var(--border-color);padding-top:10px;font-size:13px;">
            ${o.items.map(it => `<div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>${it.qty}× ${esc(it.name)} ${it.note ? `<em class="muted">(${esc(it.note)})</em>` : ''}</span><span>${fmtRp(it.price * it.qty)}</span></div>`).join('')}
            ${o.orderNote ? `<div class="muted" style="font-size:12px;margin-top:6px;">Catatan: ${esc(o.orderNote)}</div>` : ''}
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-color);">
              <span>Total Dibayar</span><span class="text-teal">${fmtRp(o.total)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('')}
  `;
}

// ==========================================================================
// 3. STAFF / ADMIN SHELL
// ==========================================================================
function renderStaffShell() {
  const isAdmin = session.role === 'admin';
  const pendingCount = db.orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;
  const lowStockCount = getLowStockIngredients().length;

  const navItems = [
    ...(isAdmin ? [{ id: 'dashboard', label: 'Dashboard', icon: ICONS.dashboard }] : []),
    { id: 'pos', label: 'POS Kasir', icon: ICONS.pos },
    { id: 'orders', label: 'Pesanan & Tracking', icon: ICONS.orders, badge: pendingCount > 0 ? pendingCount : null },
    { id: 'inventory', label: 'Menu, Stok & HPP', icon: ICONS.box, badge: lowStockCount > 0 ? lowStockCount : null, badgeClass: 'danger' },
    { id: 'cashflow', label: 'Cashflow / Arus Kas', icon: ICONS.wallet },
    ...(isAdmin ? [
      { id: 'engineering', label: 'Menu Engineering', icon: ICONS.tag },
      { id: 'report', label: 'Laporan Laba Rugi', icon: ICONS.report }
    ] : []),
    { id: 'members', label: 'Member & Promo', icon: ICONS.tag },
    ...(isAdmin ? [
      { id: 'voids', label: 'Pembatalan / Void', icon: ICONS.void },
      { id: 'employees', label: 'Karyawan', icon: ICONS.users },
      { id: 'settings', label: 'Pengaturan', icon: ICONS.settings }
    ] : [])
  ];

  // Ensure route permitted
  if (!navItems.some(n => n.id === ui.route)) ui.route = navItems[0].id;

  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = `
    <div class="sidebar-brand">
      <div class="sidebar-brand-left">
        <div class="brand-logo-mark">${renderBrandLogoInner()}</div>
        <span>${esc(db.settings.storeName || 'BarraPOS')}</span>
      </div>
      <button class="btn btn-ghost btn-icon" style="color:#fff;display:none;" id="sidebar-close-btn" onclick="toggleSidebar(false)">✕</button>
    </div>
    <nav class="sidebar-nav">
      ${navItems.map(n => `
        <button class="nav-item ${ui.route === n.id ? 'active' : ''}" onclick="navigate('${n.id}')">
          ${n.icon}
          <span>${n.label}</span>
          ${n.badge ? `<span class="nav-badge ${n.badgeClass || ''}">${n.badge}</span>` : ''}
        </button>
      `).join('')}
    </nav>
    <div class="sidebar-footer">
      <div class="user-card">
        <div class="user-avatar">${esc((session.name || 'U').slice(0, 1).toUpperCase())}</div>
        <div class="user-meta">
          <div class="u-name">${esc(session.name)}</div>
          <div class="u-role">${isAdmin ? 'Admin / Owner' : 'Kasir'}</div>
        </div>
      </div>
      <button class="nav-item" onclick="logout()">
        ${ICONS.logout}<span>Keluar</span>
      </button>
    </div>
  `;

  const titles = {
    dashboard: ['Dashboard Owner', 'Ringkasan performa penjualan, stok, dan arus kas hari ini'],
    pos: ['POS Kasir', 'Proses pesanan langsung, member promo, label cup, dan cetak struk cepat'],
    orders: ['Pesanan & Tracking', 'Pantau antrian order QR & kasir, cetak ulang struk & stiker label cup'],
    inventory: ['Menu, Stok & HPP', 'Kelola produk, harga pokok penjualan, bahan baku, foto Drive & QR meja'],
    cashflow: ['Cashflow / Arus Kas', 'Pencatatan kas masuk & keluar otomatis maupun manual'],
    engineering: ['Menu Engineering & COGS', 'Analisis kesehatan COGS, margin kontribusi, dan matriks popularitas menu'],
    report: ['Laporan Laba Rugi', 'Format standar akuntansi SAK EMKM lengkap dengan Kop Surat PDF'],
    members: ['Member & Promo', 'Database loyalitas pelanggan dan aturan promo khusus member'],
    voids: ['Pembatalan / Void', 'Riwayat pembatalan transaksi terintegrasi stok, bahan baku & kas'],
    employees: ['Manajemen Karyawan', 'Atur ID login, password, dan hak akses Admin/Kasir'],
    settings: ['Pengaturan', 'Logo outlet, suara notifikasi, ukuran label cup, QRIS, Google Sheets & Drive']
  };
  const [title, subtitle] = titles[ui.route] || ['BarraPOS', ''];

  document.getElementById('topbar').innerHTML = `
    <div class="topbar-left">
      <button class="menu-toggle" onclick="toggleSidebar(true)">${ICONS.menu}</button>
      <div class="topbar-title">
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
    </div>
    <div class="topbar-right">
      <button class="sound-toggle ${db.settings.soundEnabled !== false ? 'on' : ''}" onclick="toggleSoundEnabled()" title="Aktifkan/nonaktifkan notifikasi suara">
        ${db.settings.soundEnabled !== false ? '🔊 Suara' : '🔇 Mute'}
      </button>
      <span class="badge badge-teal">${new Date().toLocaleDateString('id-ID', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}</span>
      ${ui.route !== 'pos' ? `<button class="btn btn-primary btn-sm" onclick="navigate('pos')">+ Transaksi Baru</button>` : ''}
    </div>
  `;

  document.getElementById('sidebar-backdrop').onclick = () => toggleSidebar(false);

  const content = document.getElementById('content');
  if (ui.route === 'dashboard') content.innerHTML = renderDashboardView();
  else if (ui.route === 'pos') content.innerHTML = renderPosView();
  else if (ui.route === 'orders') content.innerHTML = renderOrdersView();
  else if (ui.route === 'inventory') {
    content.innerHTML = renderInventoryView();
    if (ui.inventoryTab === 'qr') setTimeout(renderQrCodes, 30);
  }
  else if (ui.route === 'cashflow') content.innerHTML = renderCashflowView();
  else if (ui.route === 'engineering') content.innerHTML = renderMenuEngineeringView();
  else if (ui.route === 'report') content.innerHTML = renderReportView();
  else if (ui.route === 'members') content.innerHTML = renderMembersView();
  else if (ui.route === 'voids') content.innerHTML = renderVoidsView();
  else if (ui.route === 'employees') content.innerHTML = renderEmployeesView();
  else if (ui.route === 'settings') content.innerHTML = renderSettingsView();
}

function navigate(route) {
  ui.route = route;
  toggleSidebar(false);
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderStaffShell();
}

function toggleSidebar(open) {
  document.getElementById('sidebar').classList.toggle('open', open);
  document.getElementById('sidebar-backdrop').classList.toggle('open', open);
}

// ==========================================================================
// 4. DASHBOARD OWNER (Complete SVG Charts)
// ==========================================================================
function renderDashboardView() {
  const validOrders = db.orders.filter(o => o.status !== 'void');
  const totalSales = validOrders.reduce((s, o) => s + o.total, 0);
  const totalOrders = validOrders.length;
  const avgOrder = totalOrders ? Math.round(totalSales / totalOrders) : 0;
  const totalProfit = validOrders.reduce((s, o) => s + (o.subtotal - o.discount - o.totalHpp), 0);
  const lowStock = db.ingredients.filter(i => i.stock <= i.minStock);

  // 7-day trend
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayOrders = validOrders.filter(o => isSameDay(o.createdAt, d));
    const sales = dayOrders.reduce((s, o) => s + o.total, 0);
    const profit = dayOrders.reduce((s, o) => s + (o.subtotal - o.discount - o.totalHpp), 0);
    const cfIn = db.cashflow.filter(c => c.type === 'in' && isSameDay(c.date, d)).reduce((s, c) => s + c.amount, 0);
    const cfOut = db.cashflow.filter(c => c.type === 'out' && isSameDay(c.date, d)).reduce((s, c) => s + c.amount, 0);
    days.push({
      label: d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
      sales, profit, cfIn, cfOut
    });
  }

  // Payment breakdown
  const payMap = { QRIS: 0, Tunai: 0, Transfer: 0 };
  validOrders.forEach(o => { payMap[o.paymentMethod] = (payMap[o.paymentMethod] || 0) + o.total; });

  // Top products
  const prodCount = {};
  validOrders.forEach(o => o.items.forEach(it => {
    prodCount[it.name] = (prodCount[it.name] || 0) + it.qty;
  }));
  const topProds = Object.entries(prodCount).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return `
    ${buildStockReminderBanner()}
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-head">
          <div class="kpi-icon">${ICONS.wallet}</div>
          <span class="kpi-label">Total Penjualan</span>
        </div>
        <div class="kpi-value">${fmtRp(totalSales)}</div>
        <div class="kpi-trend text-success">↑ ${validOrders.filter(o => isSameDay(o.createdAt, new Date())).length} order hari ini</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-head">
          <div class="kpi-icon">${ICONS.orders}</div>
          <span class="kpi-label">Total Transaksi</span>
        </div>
        <div class="kpi-value">${totalOrders}</div>
        <div class="kpi-trend text-teal">Rata-rata ${fmtRp(avgOrder)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-head">
          <div class="kpi-icon">${ICONS.users}</div>
          <span class="kpi-label">Total Member</span>
        </div>
        <div class="kpi-value">${db.members.length}</div>
        <div class="kpi-trend text-success">${db.promos.filter(p => p.active).length} promo aktif</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-head">
          <div class="kpi-icon">${ICONS.report}</div>
          <span class="kpi-label">Laba Kotor</span>
        </div>
        <div class="kpi-value">${fmtRp(totalProfit)}</div>
        <div class="kpi-trend text-teal">Margin ${totalSales ? Math.round((totalProfit / totalSales) * 100) : 0}%</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Tren Penjualan &amp; Laba Kotor (7 Hari Terakhir)</h3>
          <div style="display:flex;gap:12px;font-size:12px;">
            <span><span class="legend-dot" style="background:var(--teal-500)"></span>Penjualan</span>
            <span><span class="legend-dot" style="background:#f59e0b"></span>Laba Kotor</span>
          </div>
        </div>
        <div class="chart-box">${buildAreaChartSvg(days)}</div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Komposisi Metode Pembayaran</h3>
        </div>
        <div class="donut-wrap">${buildDonutChartSvg(payMap)}</div>
      </div>
    </div>

    <div class="charts-grid-equal">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Produk Terlaris</h3>
        </div>
        ${buildTopProductsBars(topProds)}
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Arus Kas Masuk vs Keluar (7 Hari)</h3>
        </div>
        <div class="chart-box">${buildCashflowBarsSvg(days)}</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Pesanan Terbaru</h3>
          <button class="btn btn-secondary btn-sm" onclick="navigate('orders')">Lihat Semua</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID Order</th><th>Meja / Sumber</th><th>Total</th><th>Bayar</th><th>Status</th></tr></thead>
            <tbody>
              ${db.orders.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5).map(o => {
                const st = STATUS_MAP[o.status] || STATUS_MAP.pending;
                return `<tr>
                  <td class="fw-700">${esc(o.id)}</td>
                  <td>${esc(o.tableNo)} <div class="muted" style="font-size:11px;">${esc(o.source)}</div></td>
                  <td class="fw-700">${fmtRp(o.total)}</td>
                  <td>${esc(o.paymentMethod)}</td>
                  <td><span class="badge ${st.badge}">${st.label}</span></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Peringatan Bahan Baku</h3>
          <button class="btn btn-secondary btn-sm" onclick="ui.inventoryTab='ingredients';navigate('inventory')">Kelola Stok</button>
        </div>
        ${lowStock.length === 0 ? `
          <div style="padding:20px;text-align:center;background:var(--success-bg);color:var(--success);border-radius:12px;font-weight:700;">
            Semua stok bahan baku aman di atas batas minimum!
          </div>
        ` : lowStock.map(i => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--border-color);border-radius:10px;margin-bottom:8px;">
            <div>
              <div class="fw-700" style="font-size:13px;">${esc(i.name)}</div>
              <div class="muted" style="font-size:11.5px;">Min: ${i.minStock} ${esc(i.unit)}</div>
            </div>
            <span class="badge badge-danger">${i.stock} ${esc(i.unit)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function buildAreaChartSvg(days) {
  const w = 620, h = 220, padL = 56, padR = 16, padT = 16, padB = 34;
  const maxVal = Math.max(100000, ...days.map(d => Math.max(d.sales, d.profit)));
  const xStep = (w - padL - padR) / Math.max(1, days.length - 1);
  const y = v => h - padB - ((v / maxVal) * (h - padT - padB));
  const x = i => padL + i * xStep;

  const salesPts = days.map((d, i) => `${x(i)},${y(d.sales)}`).join(' ');
  const profitPts = days.map((d, i) => `${x(i)},${y(d.profit)}`).join(' ');
  const areaPts = `${x(0)},${h - padB} ${salesPts} ${x(days.length - 1)},${h - padB}`;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(f => {
    const yy = y(maxVal * f);
    return `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e6efef" stroke-dasharray="3,3"/>
            <text x="${padL - 8}" y="${yy + 4}" font-size="10" fill="#849a9a" text-anchor="end">${Math.round(maxVal * f / 1000)}k</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;">
    <defs>
      <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#339995" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#339995" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    ${gridLines}
    <polygon points="${areaPts}" fill="url(#tealGrad)"/>
    <polyline points="${salesPts}" fill="none" stroke="#339995" stroke-width="2.5" stroke-linejoin="round"/>
    <polyline points="${profitPts}" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5,3" stroke-linejoin="round"/>
    ${days.map((d, i) => `
      <circle cx="${x(i)}" cy="${y(d.sales)}" r="4" fill="#fff" stroke="#339995" stroke-width="2.2"/>
      <text x="${x(i)}" y="${h - 10}" font-size="10.5" fill="#5a7070" text-anchor="middle">${d.label}</text>
    `).join('')}
  </svg>`;
}

function buildDonutChartSvg(payMap) {
  const entries = [
    { label: 'QRIS', val: payMap.QRIS || 0, color: '#339995' },
    { label: 'Tunai', val: payMap.Tunai || 0, color: '#f59e0b' },
    { label: 'Transfer', val: payMap.Transfer || 0, color: '#0284c7' }
  ];
  const total = entries.reduce((s, e) => s + e.val, 0) || 1;
  const r = 64, c = 2 * Math.PI * r;
  let offset = 0;

  const circles = entries.map(e => {
    const pct = e.val / total;
    const dash = pct * c;
    const seg = `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${e.color}" stroke-width="24"
      stroke-dasharray="${dash} ${c - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 90 90)"/>`;
    offset += dash;
    return seg;
  }).join('');

  return `
    <svg width="180" height="180" viewBox="0 0 180 180">
      <circle cx="90" cy="90" r="${r}" fill="none" stroke="#edf2f2" stroke-width="24"/>
      ${circles}
      <text x="90" y="86" font-size="11" fill="#849a9a" text-anchor="middle" font-weight="600">TOTAL</text>
      <text x="90" y="104" font-size="13" fill="#172626" text-anchor="middle" font-weight="800">${Math.round(total / 1000)}k</text>
    </svg>
    <div class="legend-list">
      ${entries.map(e => `
        <div class="legend-item">
          <span><span class="legend-dot" style="background:${e.color}"></span>${e.label}</span>
          <strong>${fmtRp(e.val)}</strong>
        </div>
      `).join('')}
    </div>
  `;
}

function buildTopProductsBars(topProds) {
  if (!topProds.length) return `<div class="empty-state"><p>Belum ada data penjualan produk.</p></div>`;
  const max = topProds[0][1] || 1;
  return `<div style="display:flex;flex-direction:column;gap:12px;">
    ${topProds.map(([name, qty]) => `
      <div>
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;">
          <span class="fw-600">${esc(name)}</span>
          <strong class="text-teal">${qty} cup/pcs</strong>
        </div>
        <div style="height:10px;background:#edf3f3;border-radius:99px;overflow:hidden;">
          <div style="height:100%;width:${Math.max(8, (qty / max) * 100)}%;background:linear-gradient(90deg,var(--teal-400),var(--teal-600));border-radius:99px;"></div>
        </div>
      </div>
    `).join('')}
  </div>`;
}

function buildCashflowBarsSvg(days) {
  const w = 480, h = 210, padL = 48, padR = 12, padT = 14, padB = 34;
  const maxVal = Math.max(100000, ...days.map(d => Math.max(d.cfIn, d.cfOut)));
  const groupW = (w - padL - padR) / days.length;
  const barW = Math.min(18, groupW * 0.34);
  const y = v => h - padB - ((v / maxVal) * (h - padT - padB));

  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;">
    ${[0, 0.5, 1].map(f => {
      const yy = y(maxVal * f);
      return `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e6efef" stroke-dasharray="3,3"/>
              <text x="${padL - 6}" y="${yy + 4}" font-size="10" fill="#849a9a" text-anchor="end">${Math.round(maxVal * f / 1000)}k</text>`;
    }).join('')}
    ${days.map((d, i) => {
      const cx = padL + i * groupW + groupW / 2;
      const inH = (d.cfIn / maxVal) * (h - padT - padB);
      const outH = (d.cfOut / maxVal) * (h - padT - padB);
      return `
        <rect x="${cx - barW - 2}" y="${h - padB - inH}" width="${barW}" height="${Math.max(2, inH)}" rx="4" fill="#339995"/>
        <rect x="${cx + 2}" y="${h - padB - outH}" width="${barW}" height="${Math.max(2, outH)}" rx="4" fill="#f87171"/>
        <text x="${cx}" y="${h - 10}" font-size="9.5" fill="#5a7070" text-anchor="middle">${d.label}</text>
      `;
    }).join('')}
  </svg>`;
}

// ==========================================================================
// 5. POS KASIR VIEW (Matches PosyMart Teal Aesthetic)
// ==========================================================================
function renderPosView() {
  const totals = calcCartTotals(ui.posCart, ui.posMemberId, ui.posPromoCode);
  const member = db.members.find(m => m.id === ui.posMemberId);
  const tables = ['Takeaway', ...Array.from({ length: db.settings.tableCount || 12 }, (_, i) => `Meja ${String(i + 1).padStart(2, '0')}`)];
  const filtered = db.products.filter(p => {
    const matchCat = ui.posCategory === 'Semua' || p.category === ui.posCategory;
    const matchQ = !ui.posSearch || p.name.toLowerCase().includes(ui.posSearch.toLowerCase()) || p.sku.toLowerCase().includes(ui.posSearch.toLowerCase());
    return matchCat && matchQ;
  });

  return `
    <div class="pos-layout">
      <!-- Left: Current Sale Cart -->
      <div class="pos-cart-panel">
        <div class="pos-cart-head">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <h3 class="card-title">Pesanan Aktif</h3>
            <span class="badge badge-teal">${ui.posCart.reduce((s, i) => s + i.qty, 0)} item</span>
          </div>
          <div class="pos-cart-meta">
            <select class="select" style="padding:7px 10px;font-size:12.5px;" onchange="ui.posTable=this.value">
              ${tables.map(t => `<option value="${t}" ${ui.posTable === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
            <input class="input" style="padding:7px 10px;font-size:12.5px;" placeholder="Nama pelanggan" value="${esc(ui.posCustomerName)}" oninput="ui.posCustomerName=this.value" />
          </div>
          <div style="display:flex;gap:6px;margin-top:8px;">
            <button class="btn btn-secondary btn-sm" style="flex:1;" onclick="openMemberLookupModal('pos')">
              ${member ? `Member: ${esc(member.name)}` : '+ Pilih Member / Promo'}
            </button>
            ${member ? `<button class="btn btn-ghost btn-sm" onclick="ui.posMemberId=null;ui.posPromoCode='';renderStaffShell()">✕</button>` : ''}
          </div>
          ${member ? `
            <select class="select" style="margin-top:8px;padding:7px 10px;font-size:12px;" onchange="ui.posPromoCode=this.value;renderStaffShell()">
              <option value="">-- Pilih Promo Member --</option>
              ${db.promos.filter(pr => pr.active).map(pr => `<option value="${esc(pr.code)}" ${ui.posPromoCode === pr.code ? 'selected' : ''}>${esc(pr.name)} (Min ${fmtRp(pr.minSpend)})</option>`).join('')}
            </select>
          ` : ''}
        </div>

        <div class="pos-cart-items">
          ${ui.posCart.length === 0 ? `
            <div class="empty-state" style="padding:28px 12px;">
              ${ICONS.cart}
              <p>Pilih menu di sebelah kanan untuk memulai transaksi kasir.</p>
            </div>
          ` : ui.posCart.map((it, idx) => {
            const p = db.products.find(x => x.id === it.productId);
            return `
              <div class="cart-item">
                <img class="cart-item-img" src="${esc(prodImg(p))}" alt="" />
                <div>
                  <h4>${esc(it.name)}</h4>
                  <div class="cart-item-price">${fmtRp(it.price * it.qty)}</div>
                  <input class="cart-item-note" placeholder="+ Catatan (less sugar...)" value="${esc(it.note)}" oninput="ui.posCart[${idx}].note=this.value" />
                </div>
                <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                  <div class="qty-stepper">
                    <button class="qty-btn" onclick="updatePosQty(${idx},-1)">−</button>
                    <span class="qty-val">${it.qty}</span>
                    <button class="qty-btn" onclick="updatePosQty(${idx},1)">+</button>
                  </div>
                  <button class="btn btn-ghost btn-sm" style="padding:2px 5px;color:var(--danger);" onclick="ui.posCart.splice(${idx},1);renderStaffShell()">${ICONS.trash}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="pos-cart-foot">
          <input class="input" style="padding:7px 10px;font-size:12px;margin-bottom:10px;" placeholder="+ Catatan pesanan keseluruhan..." value="${esc(ui.posOrderNote)}" oninput="ui.posOrderNote=this.value" />
          <div class="summary-row"><span>Subtotal</span><span>${fmtRp(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="summary-row text-success"><span>Diskon (${esc(totals.appliedPromo?.code)})</span><span>-${fmtRp(totals.discount)}</span></div>` : ''}
          ${db.settings.taxEnabled ? `<div class="summary-row"><span>Pajak (${db.settings.taxRate}%)</span><span>${fmtRp(totals.tax)}</span></div>` : ''}
          <div class="summary-row total"><span>Total</span><span>${fmtRp(totals.total)}</span></div>
          <div style="display:grid;grid-template-columns:1fr 1.6fr;gap:8px;">
            <button class="btn btn-secondary" onclick="clearPosCart()">Bersihkan</button>
            <button class="btn btn-primary" ${ui.posCart.length === 0 ? 'disabled' : ''} onclick="openPaymentModal('pos')">Bayar ${fmtRp(totals.total)}</button>
          </div>
        </div>
      </div>

      <!-- Right: Product Catalog -->
      <div>
        <div class="menu-toolbar">
          <div class="pill-bar">
            ${CATEGORIES.map(c => `<button class="pill ${ui.posCategory === c ? 'active' : ''}" onclick="ui.posCategory='${c}';renderStaffShell()">${c}</button>`).join('')}
          </div>
          <div class="search-box">
            ${ICONS.search}
            <input class="input" placeholder="Cari menu / SKU..." value="${esc(ui.posSearch)}" oninput="ui.posSearch=this.value;renderStaffShell()" />
          </div>
        </div>

        <div class="product-grid">
          ${filtered.map(p => `
            <div class="product-card ${p.stock <= 0 ? 'out-of-stock' : ''}" onclick="${p.stock > 0 ? `addToPosCart('${p.id}')` : ''}">
              <div class="product-img-wrap">
                <img src="${esc(prodImg(p))}" alt="${esc(p.name)}" />
                <span class="product-stock-badge">${p.stock > 0 ? `Stok ${p.stock}` : 'Habis'}</span>
              </div>
              <div class="product-body">
                <div>
                  <div class="product-name">${esc(p.name)}</div>
                  <div class="product-cat">${esc(p.sku)} • ${esc(p.category)}</div>
                </div>
                <div class="product-foot">
                  <div class="product-price">${fmtRp(p.price)}</div>
                  <button type="button" class="add-circle" ${p.stock <= 0 ? 'disabled' : ''}>+</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function addToPosCart(productId) {
  const p = db.products.find(x => x.id === productId);
  if (!p || p.stock <= 0) return toast('Stok produk habis', 'warning');
  const existing = ui.posCart.find(i => i.productId === productId);
  if (existing) {
    if (existing.qty >= p.stock) return toast(`Stok tersisa ${p.stock}`, 'warning');
    existing.qty += 1;
  } else {
    ui.posCart.push({ productId: p.id, name: p.name, price: p.price, hpp: p.hpp, qty: 1, note: '' });
  }
  renderStaffShell();
}

function updatePosQty(idx, delta) {
  const it = ui.posCart[idx];
  const p = db.products.find(x => x.id === it.productId);
  const next = it.qty + delta;
  if (next <= 0) ui.posCart.splice(idx, 1);
  else if (p && next > p.stock) return toast(`Stok tersisa ${p.stock}`, 'warning');
  else it.qty = next;
  renderStaffShell();
}

function clearPosCart() {
  ui.posCart = [];
  ui.posOrderNote = '';
  ui.posCustomerName = '';
  ui.posMemberId = null;
  ui.posPromoCode = '';
  renderStaffShell();
}

// ==========================================================================
// Member Lookup & Payment Modal (Shared POS & Customer)
// ==========================================================================
function openMemberLookupModal(mode) {
  openModal(`
    <div class="modal-header">
      <h3>Pilih Member BarraPOS</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label>Cari Nama / No. HP / Kode Member</label>
        <input class="input" id="member-search-input" placeholder="Ketik 0812... atau MBR-001" oninput="filterMemberList('${mode}')" />
      </div>
      <div id="member-list-result" style="display:flex;flex-direction:column;gap:8px;max-height:280px;overflow-y:auto;"></div>
    </div>
  `, 'modal-sm');
  filterMemberList(mode);
}

function filterMemberList(mode) {
  const q = (document.getElementById('member-search-input')?.value || '').toLowerCase();
  const list = db.members.filter(m =>
    !q || m.name.toLowerCase().includes(q) || m.phone.includes(q) || m.code.toLowerCase().includes(q)
  );
  const box = document.getElementById('member-list-result');
  if (!box) return;
  box.innerHTML = list.length ? list.map(m => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--border-color);border-radius:10px;cursor:pointer;" onclick="selectMemberForCart('${mode}','${m.id}')">
      <div>
        <div class="fw-700" style="font-size:13.5px;">${esc(m.name)}</div>
        <div class="muted" style="font-size:11.5px;">${esc(m.code)} • ${esc(m.phone)}</div>
      </div>
      <span class="badge badge-teal">${m.points} pts</span>
    </div>
  `).join('') : `<p class="muted text-center" style="padding:14px;">Member tidak ditemukan.</p>`;
}

function selectMemberForCart(mode, memberId) {
  if (mode === 'pos') {
    ui.posMemberId = memberId;
    closeModal();
    renderStaffShell();
  } else {
    ui.custMemberId = memberId;
    closeModal();
    openCustomerCartModal();
    renderCustomerApp();
  }
  toast('Member diterapkan! Pilih promo member jika memenuhi syarat.', 'success');
}

let payDraft = { mode: 'pos', method: 'QRIS', cash: 0 };

function openPaymentModal(mode) {
  const cart = mode === 'pos' ? ui.posCart : ui.custCart;
  if (!cart.length) return toast('Keranjang masih kosong', 'warning');
  const totals = calcCartTotals(cart, mode === 'pos' ? ui.posMemberId : ui.custMemberId, mode === 'pos' ? ui.posPromoCode : ui.custPromoCode);
  payDraft = { mode, method: 'QRIS', cash: totals.total };
  renderPaymentModal();
}

function renderPaymentModal() {
  const { mode, method } = payDraft;
  const cart = mode === 'pos' ? ui.posCart : ui.custCart;
  const totals = calcCartTotals(cart, mode === 'pos' ? ui.posMemberId : ui.custMemberId, mode === 'pos' ? ui.posPromoCode : ui.custPromoCode);
  const change = Math.max(0, (Number(payDraft.cash) || 0) - totals.total);

  openModal(`
    <div class="modal-header">
      <h3>Pembayaran • ${fmtRp(totals.total)}</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="pay-methods">
        ${['QRIS', 'Tunai', 'Transfer'].map(m => `
          <button class="pay-method-card ${method === m ? 'active' : ''}" onclick="payDraft.method='${m}';renderPaymentModal()">${m}</button>
        `).join('')}
      </div>

      ${method === 'QRIS' ? `
        <div class="qris-box">
          <div class="fw-700" style="color:var(--teal-700);">Scan QRIS ${esc(db.settings.storeName)}</div>
          <img src="${esc(db.settings.qrisLh3Url || db.settings.qrisImage)}" alt="QRIS Payment" />
          <div class="muted" style="font-size:12px;">Total yang harus dibayar: <strong style="color:var(--text-primary);">${fmtRp(totals.total)}</strong></div>
        </div>
      ` : method === 'Tunai' ? `
        <div class="field">
          <label>Uang Diterima (Rp)</label>
          <input class="input" type="number" id="pay-cash-input" value="${payDraft.cash}" oninput="payDraft.cash=Number(this.value)||0;document.getElementById('pay-change-val').textContent=fmtRp(Math.max(0,payDraft.cash-${totals.total}))" />
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
          <button class="btn btn-secondary btn-sm" onclick="payDraft.cash=${totals.total};renderPaymentModal()">Uang Pas</button>
          <button class="btn btn-secondary btn-sm" onclick="payDraft.cash=50000;renderPaymentModal()">Rp50.000</button>
          <button class="btn btn-secondary btn-sm" onclick="payDraft.cash=100000;renderPaymentModal()">Rp100.000</button>
          <button class="btn btn-secondary btn-sm" onclick="payDraft.cash=200000;renderPaymentModal()">Rp200.000</button>
        </div>
        <div style="padding:14px;background:var(--teal-50);border-radius:12px;display:flex;justify-content:space-between;align-items:center;">
          <span class="fw-600 text-teal">Kembalian</span>
          <span id="pay-change-val" style="font-size:20px;font-weight:800;color:var(--teal-700);">${fmtRp(change)}</span>
        </div>
      ` : `
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${db.settings.bankAccounts.map(b => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border:1px solid var(--border-color);border-radius:12px;">
              <div>
                <div class="fw-800">${esc(b.bank)} — ${esc(b.number)}</div>
                <div class="muted" style="font-size:12px;">a.n. ${esc(b.holder)}</div>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="copyText('${esc(b.number)}','No. Rekening ${esc(b.bank)}')">Salin</button>
            </div>
          `).join('')}
          <div class="muted" style="font-size:12px;text-align:center;">Transfer tepat sebesar <strong>${fmtRp(totals.total)}</strong> lalu klik konfirmasi.</div>
        </div>
      `}
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="completeOrderCheckout()">Konfirmasi Pembayaran &amp; Buat Order</button>
    </div>
  `);
}

function completeOrderCheckout() {
  const { mode, method } = payDraft;
  const isPos = mode === 'pos';
  const cart = isPos ? ui.posCart : ui.custCart;
  const memberId = isPos ? ui.posMemberId : ui.custMemberId;
  const promoCode = isPos ? ui.posPromoCode : ui.custPromoCode;
  const totals = calcCartTotals(cart, memberId, promoCode);

  if (method === 'Tunai' && payDraft.cash < totals.total && isPos) {
    return toast('Nominal uang tunai kurang dari total bayar!', 'error');
  }

  const orderId = genOrderId();
  const order = {
    id: orderId,
    createdAt: new Date().toISOString(),
    source: isPos ? 'Kasir POS' : 'Customer QR',
    tableNo: isPos ? ui.posTable : session.tableNo,
    customerName: (isPos ? ui.posCustomerName : ui.custCustomerName) || 'Tamu Walk-in',
    memberId: memberId || null,
    promoCode: totals.appliedPromo ? totals.appliedPromo.code : '',
    cashierName: isPos ? session.name : 'Self Order',
    orderNote: isPos ? ui.posOrderNote : ui.custOrderNote,
    status: isPos ? 'preparing' : 'pending',
    paymentMethod: method,
    paidAmount: method === 'Tunai' ? Math.max(totals.total, payDraft.cash) : totals.total,
    changeAmount: method === 'Tunai' ? Math.max(0, payDraft.cash - totals.total) : 0,
    items: cart.map(i => ({ ...i })),
    subtotal: totals.subtotal,
    discount: totals.discount,
    tax: totals.tax,
    total: totals.total,
    totalHpp: totals.totalHpp
  };

  // Save order, deduct product + recipe ingredient stock, add cashflow, award member points
  db.orders.push(order);
  deductStockForOrder(order.items);
  db.cashflow.push({
    id: 'cf-' + Date.now(),
    date: order.createdAt,
    type: 'in',
    category: 'Penjualan',
    amount: order.total,
    method: order.paymentMethod,
    refOrderId: order.id,
    note: `Penjualan ${order.id} (${order.tableNo})`
  });

  if (memberId) {
    const m = db.members.find(x => x.id === memberId);
    if (m) {
      const earned = Math.floor(order.total / 10000);
      m.points += earned;
      m.totalSpent += order.total;
    }
  }

  saveDb();

  const lowNow = getLowStockIngredients();
  if (lowNow.length > 0 && isPos) {
    toast(`⚠️ Reminder: ${lowNow.length} bahan baku menipis (${lowNow.map(i => i.name).slice(0, 2).join(', ')})`, 'warning');
  }

  if (isPos) {
    playSound('success');
    clearPosCart();
    closeModal();
    toast(`Order ${order.id} berhasil disimpan!`, 'success');
    openReceiptModal(order.id);
  } else {
    playSound('order');
    ui.custCart = [];
    ui.custOrderNote = '';
    ui.custPromoCode = '';
    ui.customerTrackQuery = order.id;
    ui.customerTab = 'track';
    closeModal();
    toast(`Pesanan ${order.id} berhasil dibuat! Pantau statusnya di sini.`, 'success');
    renderCustomerApp();
  }
}

// ==========================================================================
// 6. ORDERS, TRACKING, REPRINT RECEIPT & VOID (INTEGRATED STOCK/CASHFLOW)
// ==========================================================================
function renderOrdersView() {
  const isAdmin = session.role === 'admin';
  const list = db.orders
    .filter(o => ui.orderFilter === 'all' || o.status === ui.orderFilter)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return `
    <div class="card">
      <div class="card-header">
        <div class="pill-bar">
          ${[
            ['all', 'Semua'],
            ['pending', 'Menunggu'],
            ['preparing', 'Sedang Dibuat'],
            ['ready', 'Siap Disajikan'],
            ['completed', 'Selesai'],
            ['void', 'Dibatalkan']
          ].map(([k, lbl]) => `<button class="pill ${ui.orderFilter === k ? 'active' : ''}" onclick="ui.orderFilter='${k}';renderStaffShell()">${lbl}</button>`).join('')}
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID Order &amp; Waktu</th>
              <th>Meja / Pelanggan</th>
              <th>Item &amp; Catatan</th>
              <th>Total &amp; Metode</th>
              <th>Status</th>
              <th class="text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${list.length === 0 ? `<tr><td colspan="6" class="text-center muted" style="padding:28px;">Belum ada pesanan di filter ini.</td></tr>` : ''}
            ${list.map(o => {
              const st = STATUS_MAP[o.status] || STATUS_MAP.pending;
              const nextBtn = o.status === 'pending'
                ? `<button class="btn btn-primary btn-sm" onclick="advanceOrderStatus('${o.id}','preparing')">Buat</button>`
                : o.status === 'preparing'
                ? `<button class="btn btn-primary btn-sm" onclick="advanceOrderStatus('${o.id}','ready')">Siap</button>`
                : o.status === 'ready'
                ? `<button class="btn btn-success-soft btn-sm" onclick="advanceOrderStatus('${o.id}','completed')">Selesai</button>`
                : '';
              return `
                <tr>
                  <td>
                    <div class="fw-700">${esc(o.id)}</div>
                    <div class="muted" style="font-size:11px;">${fmtDateTime(o.createdAt)}</div>
                  </td>
                  <td>
                    <div class="fw-700">${esc(o.tableNo)}</div>
                    <div class="muted" style="font-size:11.5px;">${esc(o.customerName)} • ${esc(o.source)}</div>
                  </td>
                  <td style="font-size:12px;">
                    ${o.items.map(it => `<div>${it.qty}× ${esc(it.name)} ${it.note ? `<em class="muted">(${esc(it.note)})</em>` : ''}</div>`).join('')}
                    ${o.orderNote ? `<div class="text-teal" style="margin-top:3px;">Note: ${esc(o.orderNote)}</div>` : ''}
                  </td>
                  <td>
                    <div class="fw-700">${fmtRp(o.total)}</div>
                    <div class="muted" style="font-size:11.5px;">${esc(o.paymentMethod)}</div>
                  </td>
                  <td><span class="badge ${st.badge}">${st.label}</span></td>
                  <td class="text-right">
                    <div style="display:inline-flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
                      ${nextBtn}
                      <button class="btn btn-secondary btn-sm" onclick="openCupLabelModal('${o.id}')" title="Cetak Label Stiker Cup">🏷 Label</button>
                      <button class="btn btn-secondary btn-sm" onclick="openReceiptModal('${o.id}')" title="Cetak Struk">${ICONS.printer}</button>
                      ${isAdmin && o.status !== 'void' ? `<button class="btn btn-danger-soft btn-sm" onclick="openVoidOrderModal('${o.id}')">Void</button>` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function advanceOrderStatus(orderId, nextStatus) {
  const o = db.orders.find(x => x.id === orderId);
  if (!o) return;
  o.status = nextStatus;
  saveDb();
  toast(`Status ${orderId} diubah ke ${STATUS_MAP[nextStatus].label}`, 'success');
  renderStaffShell();
}

function buildReceiptHtml(o) {
  const logo = outletLogoUrl();
  return `
    <div class="receipt-paper">
      <div class="receipt-center">
        ${logo ? `<img class="receipt-logo" src="${esc(logo)}" alt="Logo" />` : ''}
        <div class="receipt-title">${esc(db.settings.storeName.toUpperCase())}</div>
        <div style="font-size:11px;">${esc(db.settings.address)}</div>
        <div style="font-size:11px;">Telp: ${esc(db.settings.phone)}</div>
      </div>
      <div class="receipt-divider"></div>
      <div class="receipt-row"><span>No: ${esc(o.id)}</span><span>${esc(o.tableNo)}</span></div>
      <div class="receipt-row"><span>Tgl: ${fmtDateTime(o.createdAt)}</span></div>
      <div class="receipt-row"><span>Kasir: ${esc(o.cashierName)}</span><span>${esc(o.source)}</span></div>
      <div class="receipt-row"><span>Pelanggan: ${esc(o.customerName)}</span></div>
      <div class="receipt-divider"></div>
      ${o.items.map(it => `
        <div>
          <div class="receipt-row"><span>${it.qty}x ${esc(it.name)}</span><span>${fmtRp(it.price * it.qty)}</span></div>
          ${it.note ? `<div style="font-size:10.5px;color:#444;padding-left:10px;">* ${esc(it.note)}</div>` : ''}
        </div>
      `).join('')}
      ${o.orderNote ? `<div style="font-size:10.5px;margin-top:4px;">Catatan: ${esc(o.orderNote)}</div>` : ''}
      <div class="receipt-divider"></div>
      <div class="receipt-row"><span>Subtotal</span><span>${fmtRp(o.subtotal)}</span></div>
      ${o.discount > 0 ? `<div class="receipt-row"><span>Diskon (${esc(o.promoCode)})</span><span>-${fmtRp(o.discount)}</span></div>` : ''}
      ${o.tax > 0 ? `<div class="receipt-row"><span>Pajak</span><span>${fmtRp(o.tax)}</span></div>` : ''}
      <div class="receipt-row" style="font-weight:900;font-size:13.5px;margin-top:4px;"><span>TOTAL</span><span>${fmtRp(o.total)}</span></div>
      <div class="receipt-row"><span>Bayar (${esc(o.paymentMethod)})</span><span>${fmtRp(o.paidAmount)}</span></div>
      ${o.paymentMethod === 'Tunai' ? `<div class="receipt-row"><span>Kembalian</span><span>${fmtRp(o.changeAmount)}</span></div>` : ''}
      ${o.status === 'void' ? `<div class="receipt-center" style="font-weight:900;margin-top:8px;">*** TRANSAKSI DIBATALKAN (VOID) ***</div>` : ''}
      <div class="receipt-divider"></div>
      <div class="receipt-center" style="white-space:pre-line;font-size:11px;">${esc(db.settings.receiptFooter)}</div>
    </div>
  `;
}

function openReceiptModal(orderId) {
  const o = db.orders.find(x => x.id === orderId);
  if (!o) return;
  openModal(`
    <div class="modal-header">
      <h3>Struk Transaksi ${esc(o.id)}</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body" style="background:var(--bg-subtle);">
      ${buildReceiptHtml(o)}
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Tutup</button>
      <button class="btn btn-secondary" onclick="openCupLabelModal('${o.id}')">🏷 Label Cup</button>
      <button class="btn btn-primary" onclick="printElement(buildReceiptHtml(db.orders.find(x=>x.id==='${o.id}')))">${ICONS.printer} Cetak Struk</button>
    </div>
  `, 'modal-sm');
}

function printElement(html) {
  const root = document.getElementById('print-root');
  root.innerHTML = html;
  setTimeout(() => { window.print(); }, 120);
}

// Void Order (Admin Only - Integrated with Stock, Raw Material, Cashflow, Member Points)
function openVoidOrderModal(orderId) {
  const o = db.orders.find(x => x.id === orderId);
  if (!o) return;
  openModal(`
    <div class="modal-header">
      <h3>Pembatalan Order (Void) — ${esc(o.id)}</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div style="padding:12px 14px;background:var(--warning-bg);color:#92400e;border-radius:10px;font-size:12.5px;margin-bottom:14px;">
        Pembatalan order ini akan secara otomatis:
        <ul style="margin:6px 0 0 18px;">
          <li>Mengembalikan <strong>stok produk</strong> (${o.items.reduce((s, i) => s + i.qty, 0)} item)</li>
          <li>Mengembalikan <strong>stok bahan baku</strong> sesuai resep menu</li>
          <li>Mencatat pembalikan <strong>Cashflow keluar</strong> sebesar ${fmtRp(o.total)}</li>
          <li>Mengurangi poin member (jika menggunakan member)</li>
        </ul>
      </div>
      <div class="field">
        <label>Alasan Pembatalan</label>
        <textarea class="textarea" id="void-reason-input" required placeholder="Contoh: Customer salah pesan / pembayaran double"></textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-danger" onclick="confirmVoidOrder('${o.id}')">Konfirmasi Void Order</button>
    </div>
  `, 'modal-sm');
}

function confirmVoidOrder(orderId) {
  const reason = document.getElementById('void-reason-input')?.value.trim();
  if (!reason) return toast('Mohon isi alasan pembatalan order', 'warning');
  const o = db.orders.find(x => x.id === orderId);
  if (!o || o.status === 'void') return;

  o.status = 'void';
  o.voidReason = reason;
  o.voidAt = new Date().toISOString();
  o.voidBy = session.name;

  // 1. Restore product stock & raw materials
  restoreStockForOrder(o.items);

  // 2. Reverse cashflow
  db.cashflow.push({
    id: 'cf-void-' + Date.now(),
    date: new Date().toISOString(),
    type: 'out',
    category: 'Retur / Void Penjualan',
    amount: o.total,
    method: o.paymentMethod,
    refOrderId: o.id,
    note: `Void ${o.id}: ${reason}`
  });

  // 3. Reverse member points
  if (o.memberId) {
    const m = db.members.find(x => x.id === o.memberId);
    if (m) {
      m.points = Math.max(0, m.points - Math.floor(o.total / 10000));
      m.totalSpent = Math.max(0, m.totalSpent - o.total);
    }
  }

  // 4. Audit log
  db.voidLogs.unshift({
    id: 'VOID-' + Date.now(),
    orderId: o.id,
    amount: o.total,
    reason,
    by: session.name,
    date: new Date().toISOString(),
    itemsSummary: o.items.map(i => `${i.qty}x ${i.name}`).join(', ')
  });

  saveDb();
  closeModal();
  toast(`Order ${o.id} dibatalkan. Stok & bahan baku telah dikembalikan.`, 'success');
  renderStaffShell();
}

// ==========================================================================
// 7. MENU, STOK PRODUK, HPP, BAHAN BAKU & QR MEJA
// ==========================================================================
function renderInventoryView() {
  return `
    <div class="subtabs">
      <button class="subtab ${ui.inventoryTab === 'products' ? 'active' : ''}" onclick="ui.inventoryTab='products';renderStaffShell()">Produk, HPP &amp; Foto</button>
      <button class="subtab ${ui.inventoryTab === 'ingredients' ? 'active' : ''}" onclick="ui.inventoryTab='ingredients';renderStaffShell()">Stok Bahan Baku</button>
      <button class="subtab ${ui.inventoryTab === 'qr' ? 'active' : ''}" onclick="ui.inventoryTab='qr';renderStaffShell()">QR Barcode Meja</button>
    </div>

    ${ui.inventoryTab === 'products' ? `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Daftar Produk &amp; HPP (${db.products.length})</h3>
          <button class="btn btn-primary btn-sm" onclick="openProductModal()">+ Tambah Produk</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Produk</th><th>Kategori</th><th>HPP</th><th>Harga Jual</th><th>Margin</th><th>Stok</th><th>Drive lh3</th><th class="text-right">Aksi</th></tr>
            </thead>
            <tbody>
              ${db.products.map(p => {
                const margin = p.price - p.hpp;
                const marginPct = p.price ? Math.round((margin / p.price) * 100) : 0;
                return `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;">
                        <img class="table-thumb" src="${esc(prodImg(p))}" alt="" />
                        <div>
                          <div class="fw-700">${esc(p.name)}</div>
                          <div class="muted" style="font-size:11px;">${esc(p.sku)} • ${(p.recipe || []).length} bahan</div>
                        </div>
                      </div>
                    </td>
                    <td><span class="badge badge-slate">${esc(p.category)}</span></td>
                    <td>${fmtRp(p.hpp)}</td>
                    <td class="fw-700">${fmtRp(p.price)}</td>
                    <td class="text-success fw-700">${fmtRp(margin)} <span class="muted">(${marginPct}%)</span></td>
                    <td><span class="badge ${p.stock <= 10 ? 'badge-danger' : 'badge-teal'}">${p.stock}</span></td>
                    <td style="font-size:11px;">${p.lh3Url ? `<span class="badge badge-success">GDrive lh3</span>` : `<span class="badge badge-slate">Lokal</span>`}</td>
                    <td class="text-right">
                      <button class="btn btn-secondary btn-sm" onclick="openProductModal('${p.id}')">Edit</button>
                      <button class="btn btn-danger-soft btn-sm" onclick="deleteProduct('${p.id}')">${ICONS.trash}</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : ui.inventoryTab === 'ingredients' ? `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Stok Bahan Baku (Terintegrasi Resep &amp; Void)</h3>
          <button class="btn btn-primary btn-sm" onclick="openIngredientModal()">+ Tambah Bahan Baku</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Nama Bahan</th><th>Stok Saat Ini</th><th>Batas Min.</th><th>Harga / Unit</th><th>Status</th><th class="text-right">Aksi</th></tr></thead>
            <tbody>
              ${db.ingredients.map(i => `
                <tr>
                  <td class="fw-700">${esc(i.name)}</td>
                  <td class="fw-700">${i.stock} ${esc(i.unit)}</td>
                  <td>${i.minStock} ${esc(i.unit)}</td>
                  <td>${fmtRp(i.costPerUnit)}</td>
                  <td>${i.stock <= i.minStock ? '<span class="badge badge-danger">Menipis</span>' : '<span class="badge badge-success">Aman</span>'}</td>
                  <td class="text-right">
                    <button class="btn btn-primary btn-sm" onclick="openRestockModal('${i.id}')">+ Restock</button>
                    <button class="btn btn-secondary btn-sm" onclick="openIngredientModal('${i.id}')">Edit</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Barcode / QR Code Meja Self-Order</h3>
            <p class="muted" style="font-size:12px;">Scan untuk langsung membuka BarraPOS Customer Mode dengan nomor meja otomatis.</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="printQrSheet()">${ICONS.printer} Cetak Semua QR</button>
        </div>
        <div class="qr-sheet" id="qr-sheet-container">
          ${Array.from({ length: db.settings.tableCount || 12 }, (_, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const url = `${window.location.origin}${window.location.pathname}?meja=${num}`;
            return `
              <div class="qr-card">
                <div style="font-weight:800;font-size:13px;color:var(--teal-700);">${esc(db.settings.storeName)}</div>
                <div style="font-size:18px;font-weight:800;margin:2px 0;">MEJA ${num}</div>
                <div class="qr-canvas-holder" data-qr-url="${esc(url)}"></div>
                <div class="muted" style="font-size:10.5px;">Scan untuk pesan mandiri</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `}
  `;
}

function renderQrCodes() {
  document.querySelectorAll('.qr-canvas-holder').forEach(holder => {
    const url = holder.getAttribute('data-qr-url');
    if (typeof qrcode === 'function') {
      const qr = qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      holder.innerHTML = qr.createSvgTag(4, 2);
    } else {
      holder.innerHTML = `<div style="width:110px;height:110px;border:2px dashed var(--teal-400);display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--teal-700);">QR ${esc(url.slice(-7))}</div>`;
    }
  });
}

function printQrSheet() {
  const sheet = document.getElementById('qr-sheet-container');
  if (!sheet) return;
  printElement(`<div style="text-align:center;margin-bottom:14px;"><h2>QR Meja Self-Order — ${esc(db.settings.storeName)}</h2></div><div class="qr-sheet">${sheet.innerHTML}</div>`);
}

let tempProductImg = { image: 'assets/cappuccino.jpg', lh3Url: '' };

function openProductModal(id = null) {
  const p = id ? db.products.find(x => x.id === id) : null;
  tempProductImg = { image: p ? p.image : 'assets/cappuccino.jpg', lh3Url: p ? (p.lh3Url || '') : '' };
  const recipe = p ? (p.recipe || []) : [];

  openModal(`
    <div class="modal-header">
      <h3>${p ? 'Edit Produk' : 'Tambah Produk Baru'}</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="form-grid-2">
        <div class="field"><label>Nama Produk</label><input class="input" id="prod-name" value="${esc(p?.name || '')}" placeholder="Es Kopi Susu..." /></div>
        <div class="field"><label>SKU</label><input class="input" id="prod-sku" value="${esc(p?.sku || 'SKU-' + (db.products.length + 1).toString().padStart(3, '0'))}" /></div>
      </div>
      <div class="form-grid-3">
        <div class="field"><label>Kategori</label>
          <select class="select" id="prod-cat">
            ${CATEGORIES.filter(c => c !== 'Semua').map(c => `<option value="${c}" ${p?.category === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>HPP (Rp)</label><input class="input" type="number" id="prod-hpp" value="${p?.hpp || 0}" /></div>
        <div class="field"><label>Harga Jual (Rp)</label><input class="input" type="number" id="prod-price" value="${p?.price || 0}" /></div>
      </div>
      <div class="field"><label>Stok Produk Jadi</label><input class="input" type="number" id="prod-stock" value="${p?.stock ?? 20}" /></div>

      <div class="field">
        <label>Foto Produk (Auto Upload ke Google Drive → link lh3)</label>
        <label class="upload-drop" for="prod-file-input">
          <div style="color:var(--teal-700);font-weight:700;font-size:13px;">Klik untuk upload foto produk</div>
          <div class="muted" style="font-size:11.5px;">${db.settings.driveScriptUrl ? 'Terhubung ke Google Drive Web App (auto jadi link lh3)' : 'Mode lokal aktif — hubungkan GAS di Pengaturan untuk live Drive'}</div>
        </label>
        <input type="file" id="prod-file-input" accept="image/*" class="hidden" onchange="handleProductImageUpload(this)" />
        <div class="upload-preview">
          <img id="prod-preview-img" src="${esc(tempProductImg.lh3Url || tempProductImg.image)}" alt="" />
          <div style="flex:1;min-width:0;">
            <div style="font-size:11.5px;font-weight:700;">URL Link lh3 / Gambar</div>
            <input class="input" style="margin-top:4px;padding:6px 8px;font-size:11.5px;" id="prod-lh3-input" value="${esc(tempProductImg.lh3Url)}" placeholder="https://lh3.googleusercontent.com/d/..." />
          </div>
        </div>
      </div>

      <div class="field">
        <label>Resep Bahan Baku (untuk potong otomatis saat transaksi &amp; kembali saat Void)</label>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${db.ingredients.map(i => {
            const existing = recipe.find(r => r.ingredientId === i.id);
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;">
                <span>${esc(i.name)} (${esc(i.unit)})</span>
                <input class="input recipe-qty-input" data-ing-id="${i.id}" type="number" step="0.1" style="width:90px;padding:5px 8px;" value="${existing ? existing.qty : 0}" />
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveProduct('${id || ''}')">Simpan Produk</button>
    </div>
  `, 'modal-lg');
}

async function handleProductImageUpload(input) {
  const file = input.files?.[0];
  if (!file) return;
  toast('Mengunggah foto...', 'default');
  const res = await uploadImageToDrive(file, 'menu');
  tempProductImg = { image: res.image, lh3Url: res.lh3Url };
  const imgEl = document.getElementById('prod-preview-img');
  const lh3El = document.getElementById('prod-lh3-input');
  if (imgEl) imgEl.src = res.lh3Url || res.image;
  if (lh3El && res.lh3Url) lh3El.value = res.lh3Url;
  toast(res.live ? 'Foto berhasil masuk Google Drive & link lh3 siap!' : 'Foto tersimpan lokal (preview aktif)', 'success');
}

function saveProduct(id) {
  const name = document.getElementById('prod-name').value.trim();
  if (!name) return toast('Nama produk wajib diisi', 'warning');
  const recipe = [];
  document.querySelectorAll('.recipe-qty-input').forEach(inp => {
    const qty = Number(inp.value) || 0;
    if (qty > 0) recipe.push({ ingredientId: inp.getAttribute('data-ing-id'), qty });
  });
  const payload = {
    name,
    sku: document.getElementById('prod-sku').value.trim(),
    category: document.getElementById('prod-cat').value,
    hpp: Number(document.getElementById('prod-hpp').value) || 0,
    price: Number(document.getElementById('prod-price').value) || 0,
    stock: Number(document.getElementById('prod-stock').value) || 0,
    image: tempProductImg.image,
    lh3Url: document.getElementById('prod-lh3-input').value.trim(),
    recipe
  };
  if (id) {
    const idx = db.products.findIndex(x => x.id === id);
    if (idx > -1) db.products[idx] = { ...db.products[idx], ...payload };
  } else {
    db.products.push({ id: 'p-' + Date.now(), ...payload });
  }
  saveDb();
  closeModal();
  toast('Produk berhasil disimpan', 'success');
  renderStaffShell();
}

function deleteProduct(id) {
  if (!confirm('Hapus produk ini?')) return;
  db.products = db.products.filter(x => x.id !== id);
  saveDb();
  toast('Produk dihapus', 'success');
  renderStaffShell();
}

function openIngredientModal(id = null) {
  const i = id ? db.ingredients.find(x => x.id === id) : null;
  openModal(`
    <div class="modal-header">
      <h3>${i ? 'Edit Bahan Baku' : 'Tambah Bahan Baku'}</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="field"><label>Nama Bahan</label><input class="input" id="ing-name" value="${esc(i?.name || '')}" /></div>
      <div class="form-grid-2">
        <div class="field"><label>Satuan</label><input class="input" id="ing-unit" value="${esc(i?.unit || 'gram')}" placeholder="gram / ml / pcs" /></div>
        <div class="field"><label>Harga per Unit (Rp)</label><input class="input" type="number" id="ing-cost" value="${i?.costPerUnit || 0}" /></div>
      </div>
      <div class="form-grid-2">
        <div class="field"><label>Stok Saat Ini</label><input class="input" type="number" id="ing-stock" value="${i?.stock || 0}" /></div>
        <div class="field"><label>Batas Stok Minimum</label><input class="input" type="number" id="ing-min" value="${i?.minStock || 100}" /></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveIngredient('${id || ''}')">Simpan</button>
    </div>
  `, 'modal-sm');
}

function saveIngredient(id) {
  const name = document.getElementById('ing-name').value.trim();
  if (!name) return toast('Nama bahan wajib diisi', 'warning');
  const payload = {
    name,
    unit: document.getElementById('ing-unit').value.trim() || 'pcs',
    costPerUnit: Number(document.getElementById('ing-cost').value) || 0,
    stock: Number(document.getElementById('ing-stock').value) || 0,
    minStock: Number(document.getElementById('ing-min').value) || 0
  };
  if (id) {
    const idx = db.ingredients.findIndex(x => x.id === id);
    if (idx > -1) db.ingredients[idx] = { ...db.ingredients[idx], ...payload };
  } else {
    db.ingredients.push({ id: 'ing-' + Date.now(), ...payload });
  }
  saveDb();
  closeModal();
  toast('Bahan baku disimpan', 'success');
  renderStaffShell();
}

function openRestockModal(id) {
  const i = db.ingredients.find(x => x.id === id);
  if (!i) return;
  openModal(`
    <div class="modal-header">
      <h3>Restock: ${esc(i.name)}</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="field"><label>Jumlah Tambahan (${esc(i.unit)})</label><input class="input" type="number" id="restock-qty" value="100" /></div>
      <div class="field"><label>Total Biaya Pembelian (Rp)</label><input class="input" type="number" id="restock-cost" value="${i.costPerUnit * 100}" /></div>
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;">
        <input type="checkbox" id="restock-cf" checked /> Catat otomatis sebagai Cashflow Keluar (Pembelian Bahan)
      </label>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="confirmRestock('${id}')">Simpan Restock</button>
    </div>
  `, 'modal-sm');
}

function confirmRestock(id) {
  const i = db.ingredients.find(x => x.id === id);
  const qty = Number(document.getElementById('restock-qty').value) || 0;
  const cost = Number(document.getElementById('restock-cost').value) || 0;
  const recordCf = document.getElementById('restock-cf').checked;
  if (!i || qty <= 0) return toast('Jumlah restock harus lebih dari 0', 'warning');
  i.stock = +(i.stock + qty).toFixed(2);
  if (recordCf && cost > 0) {
    db.cashflow.push({
      id: 'cf-' + Date.now(),
      date: new Date().toISOString(),
      type: 'out',
      category: 'Pembelian Bahan Baku',
      amount: cost,
      method: 'Tunai',
      refOrderId: null,
      note: `Restock ${qty} ${i.unit} ${i.name}`
    });
  }
  saveDb();
  closeModal();
  toast(`Stok ${i.name} bertambah +${qty} ${i.unit}`, 'success');
  renderStaffShell();
}

// ==========================================================================
// 8. CASHFLOW / ARUS KAS
// ==========================================================================
function renderCashflowView() {
  const list = db.cashflow
    .filter(c => ui.cfFilterType === 'all' || c.type === ui.cfFilterType)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalIn = db.cashflow.filter(c => c.type === 'in').reduce((s, c) => s + c.amount, 0);
  const totalOut = db.cashflow.filter(c => c.type === 'out').reduce((s, c) => s + c.amount, 0);

  return `
    <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr);">
      <div class="kpi-card">
        <div class="kpi-label">Total Kas Masuk</div>
        <div class="kpi-value text-success">${fmtRp(totalIn)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Total Kas Keluar</div>
        <div class="kpi-value text-danger">${fmtRp(totalOut)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Saldo Arus Kas Bersih</div>
        <div class="kpi-value text-teal">${fmtRp(totalIn - totalOut)}</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="pill-bar">
          <button class="pill ${ui.cfFilterType === 'all' ? 'active' : ''}" onclick="ui.cfFilterType='all';renderStaffShell()">Semua</button>
          <button class="pill ${ui.cfFilterType === 'in' ? 'active' : ''}" onclick="ui.cfFilterType='in';renderStaffShell()">Kas Masuk</button>
          <button class="pill ${ui.cfFilterType === 'out' ? 'active' : ''}" onclick="ui.cfFilterType='out';renderStaffShell()">Kas Keluar</button>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-secondary btn-sm" onclick="exportCashflowCsv()">Ekspor CSV</button>
          <button class="btn btn-primary btn-sm" onclick="openCashflowModal()">+ Catat Kas</button>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>Tanggal</th><th>Tipe</th><th>Kategori</th><th>Metode</th><th>Keterangan</th><th class="text-right">Nominal</th></tr></thead>
          <tbody>
            ${list.map(c => `
              <tr>
                <td>${fmtDateTime(c.date)}</td>
                <td><span class="badge ${c.type === 'in' ? 'badge-success' : 'badge-danger'}">${c.type === 'in' ? 'Masuk' : 'Keluar'}</span></td>
                <td class="fw-600">${esc(c.category)}</td>
                <td>${esc(c.method)}</td>
                <td>${esc(c.note)}</td>
                <td class="text-right fw-700 ${c.type === 'in' ? 'text-success' : 'text-danger'}">${c.type === 'in' ? '+' : '-'}${fmtRp(c.amount)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openCashflowModal() {
  openModal(`
    <div class="modal-header">
      <h3>Catat Arus Kas Manual</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="form-grid-2">
        <div class="field"><label>Jenis</label>
          <select class="select" id="cf-type">
            <option value="out">Kas Keluar (Biaya/Beban)</option>
            <option value="in">Kas Masuk (Pendapatan Lain)</option>
          </select>
        </div>
        <div class="field"><label>Metode</label>
          <select class="select" id="cf-method">
            <option value="Tunai">Tunai</option>
            <option value="Transfer">Transfer</option>
            <option value="QRIS">QRIS</option>
          </select>
        </div>
      </div>
      <div class="field"><label>Kategori</label>
        <select class="select" id="cf-cat">
          <option>Listrik & Air</option>
          <option>Gaji Karyawan</option>
          <option>Sewa Tempat</option>
          <option>Bahan Kemasan</option>
          <option>Operasional Umum</option>
          <option>Pemasaran</option>
          <option>Pendapatan Lain-lain</option>
        </select>
      </div>
      <div class="field"><label>Nominal (Rp)</label><input class="input" type="number" id="cf-amount" placeholder="50000" /></div>
      <div class="field"><label>Keterangan</label><input class="input" id="cf-note" placeholder="Contoh: Bayar token listrik" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveCashflow()">Simpan</button>
    </div>
  `, 'modal-sm');
}

function saveCashflow() {
  const amount = Number(document.getElementById('cf-amount').value) || 0;
  if (amount <= 0) return toast('Nominal harus lebih dari 0', 'warning');
  db.cashflow.push({
    id: 'cf-' + Date.now(),
    date: new Date().toISOString(),
    type: document.getElementById('cf-type').value,
    category: document.getElementById('cf-cat').value,
    method: document.getElementById('cf-method').value,
    amount,
    refOrderId: null,
    note: document.getElementById('cf-note').value.trim() || '-'
  });
  saveDb();
  closeModal();
  toast('Arus kas berhasil dicatat', 'success');
  renderStaffShell();
}

function exportCashflowCsv() {
  const rows = [['Tanggal', 'Tipe', 'Kategori', 'Metode', 'Nominal', 'Keterangan']];
  db.cashflow.forEach(c => rows.push([fmtDateTime(c.date), c.type, c.category, c.method, c.amount, `"${(c.note || '').replace(/"/g, '""')}"`]));
  const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `cashflow-barrapos-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
}

// ==========================================================================
// 9. LAPORAN LABA RUGI STANDAR AKUNTANSI (KOP SURAT PDF)
// ==========================================================================
function getReportFiltered() {
  const now = new Date();
  const match = (iso) => {
    const d = new Date(iso);
    if (ui.reportPeriod === 'today') return isSameDay(iso, now);
    if (ui.reportPeriod === 'month') return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    return true;
  };
  return {
    orders: db.orders.filter(o => match(o.createdAt)),
    cashflow: db.cashflow.filter(c => match(c.date))
  };
}

function buildIncomeStatementPaper() {
  const { orders, cashflow } = getReportFiltered();
  const validOrders = orders.filter(o => o.status !== 'void');
  const voidOrders = orders.filter(o => o.status === 'void');

  const grossSales = orders.reduce((s, o) => s + o.subtotal, 0);
  const memberDiscounts = validOrders.reduce((s, o) => s + o.discount, 0);
  const voidReturns = voidOrders.reduce((s, o) => s + (o.subtotal - o.discount), 0);
  const netSales = grossSales - memberDiscounts - voidReturns;

  const totalHpp = validOrders.reduce((s, o) => s + o.totalHpp, 0);
  const grossProfit = netSales - totalHpp;

  // Group operational expenses from cashflow (excluding Penjualan, Retur/Void, Pembelian Bahan Baku)
  const opGroups = {};
  cashflow.filter(c => c.type === 'out' && !['Retur / Void Penjualan', 'Pembelian Bahan Baku'].includes(c.category)).forEach(c => {
    opGroups[c.category] = (opGroups[c.category] || 0) + c.amount;
  });
  const totalOpEx = Object.values(opGroups).reduce((s, v) => s + v, 0);

  const otherIncome = cashflow.filter(c => c.type === 'in' && c.category !== 'Penjualan').reduce((s, c) => s + c.amount, 0);
  const netProfit = grossProfit - totalOpEx + otherIncome;
  const periodLabel = ui.reportPeriod === 'today'
    ? `Hari Ini (${fmtDate(new Date().toISOString())})`
    : ui.reportPeriod === 'month'
    ? new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    : 'Semua Periode Tercatat';

  return `
    <div class="statement-paper">
      <div class="kop-surat">
        <div class="kop-logo">${outletLogoUrl() ? `<img src="${esc(outletLogoUrl())}" alt="Logo" />` : esc((db.settings.storeName || 'B').slice(0, 1).toUpperCase())}</div>
        <div class="kop-info">
          <h2>${esc(db.settings.legalName.toUpperCase())} — ${esc(db.settings.storeName.toUpperCase())}</h2>
          <p>${esc(db.settings.address)}</p>
          <p>Telp: ${esc(db.settings.phone)} • Email: ${esc(db.settings.email)} • NPWP: ${esc(db.settings.npwp)}</p>
        </div>
      </div>

      <div class="text-center" style="margin-bottom:18px;">
        <h3 style="font-size:17px;font-weight:800;letter-spacing:.03em;">LAPORAN LABA RUGI (INCOME STATEMENT)</h3>
        <div class="muted" style="font-size:12.5px;">Periode: ${periodLabel} • Disusun sesuai Standar Akuntansi (SAK EMKM)</div>
      </div>

      <table class="stmt-table">
        <tbody>
          <tr class="stmt-section"><td colspan="2">I. PENDAPATAN USAHA</td></tr>
          <tr><td class="stmt-indent">Penjualan Kotor</td><td class="text-right">${fmtRp(grossSales)}</td></tr>
          <tr><td class="stmt-indent">Potongan / Diskon Promo Member</td><td class="text-right">(${fmtRp(memberDiscounts)})</td></tr>
          <tr><td class="stmt-indent">Retur &amp; Pembatalan Order (Void)</td><td class="text-right">(${fmtRp(voidReturns)})</td></tr>
          <tr class="stmt-subtotal"><td>Pendapatan Usaha Bersih</td><td class="text-right">${fmtRp(netSales)}</td></tr>

          <tr class="stmt-section"><td colspan="2">II. BEBAN POKOK PENJUALAN (HPP)</td></tr>
          <tr><td class="stmt-indent">HPP Produk Terjual</td><td class="text-right">(${fmtRp(totalHpp)})</td></tr>
          <tr class="stmt-subtotal"><td>LABA KOTOR (GROSS PROFIT)</td><td class="text-right">${fmtRp(grossProfit)}</td></tr>

          <tr class="stmt-section"><td colspan="2">III. BEBAN OPERASIONAL</td></tr>
          ${Object.keys(opGroups).length === 0 ? `<tr><td class="stmt-indent muted">Tidak ada beban operasional tercatat pada periode ini</td><td class="text-right">Rp0</td></tr>` :
            Object.entries(opGroups).map(([cat, val]) => `<tr><td class="stmt-indent">${esc(cat)}</td><td class="text-right">(${fmtRp(val)})</td></tr>`).join('')}
          <tr class="stmt-subtotal"><td>Total Beban Operasional</td><td class="text-right">(${fmtRp(totalOpEx)})</td></tr>

          <tr class="stmt-section"><td colspan="2">IV. PENDAPATAN / (BEBAN) LAIN-LAIN</td></tr>
          <tr><td class="stmt-indent">Pendapatan Lain-lain</td><td class="text-right">${fmtRp(otherIncome)}</td></tr>

          <tr class="stmt-total"><td>LABA (RUGI) BERSIH SEBELUM PAJAK</td><td class="text-right">${fmtRp(netProfit)}</td></tr>
        </tbody>
      </table>

      <div style="display:flex;justify-content:space-between;margin-top:14px;font-size:12px;color:var(--text-secondary);">
        <span>Gross Profit Margin: <strong>${netSales ? Math.round((grossProfit / netSales) * 100) : 0}%</strong></span>
        <span>Net Profit Margin: <strong>${netSales ? Math.round((netProfit / netSales) * 100) : 0}%</strong></span>
      </div>

      <div class="signature-row">
        <div class="signature-box">
          <div>${new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
          <div>Mengetahui, Owner / Direktur</div>
          <div class="signature-line">${esc(db.settings.ownerName)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderReportView() {
  return `
    <div class="card-header" style="margin-bottom:14px;">
      <div class="pill-bar">
        <button class="pill ${ui.reportPeriod === 'today' ? 'active' : ''}" onclick="ui.reportPeriod='today';renderStaffShell()">Hari Ini</button>
        <button class="pill ${ui.reportPeriod === 'month' ? 'active' : ''}" onclick="ui.reportPeriod='month';renderStaffShell()">Bulan Ini</button>
        <button class="pill ${ui.reportPeriod === 'all' ? 'active' : ''}" onclick="ui.reportPeriod='all';renderStaffShell()">Semua Periode</button>
      </div>
      <button class="btn btn-primary" onclick="printElement(buildIncomeStatementPaper())">${ICONS.printer} Download PDF / Cetak Kop Surat</button>
    </div>
    ${buildIncomeStatementPaper()}
  `;
}

// ==========================================================================
// 10. MEMBER & PROMO KHUSUS MEMBER
// ==========================================================================
function renderMembersView() {
  return `
    <div class="subtabs">
      <button class="subtab ${ui.memberTab === 'members' ? 'active' : ''}" onclick="ui.memberTab='members';renderStaffShell()">Database Member (${db.members.length})</button>
      <button class="subtab ${ui.memberTab === 'promos' ? 'active' : ''}" onclick="ui.memberTab='promos';renderStaffShell()">Promo Khusus Member (${db.promos.length})</button>
    </div>

    ${ui.memberTab === 'members' ? `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Daftar Member BarraPOS</h3>
          <button class="btn btn-primary btn-sm" onclick="openMemberFormModal()">+ Tambah Member</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Kode</th><th>Nama</th><th>No. HP</th><th>Poin</th><th>Total Belanja</th><th class="text-right">Aksi</th></tr></thead>
            <tbody>
              ${db.members.map(m => `
                <tr>
                  <td class="fw-700">${esc(m.code)}</td>
                  <td class="fw-600">${esc(m.name)}</td>
                  <td>${esc(m.phone)}</td>
                  <td><span class="badge badge-teal">${m.points} pts</span></td>
                  <td class="fw-700">${fmtRp(m.totalSpent)}</td>
                  <td class="text-right">
                    <button class="btn btn-danger-soft btn-sm" onclick="deleteMember('${m.id}')">${ICONS.trash}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : `
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Aturan Promo Khusus Member</h3>
          <button class="btn btn-primary btn-sm" onclick="openPromoFormModal()">+ Tambah Promo</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Kode Promo</th><th>Nama Promo</th><th>Potongan</th><th>Min. Belanja</th><th>Kategori</th><th>Status</th><th class="text-right">Aksi</th></tr></thead>
            <tbody>
              ${db.promos.map(pr => `
                <tr>
                  <td class="fw-800 text-teal">${esc(pr.code)}</td>
                  <td><div class="fw-700">${esc(pr.name)}</div><div class="muted" style="font-size:11px;">${esc(pr.desc || '')}</div></td>
                  <td class="fw-700">${pr.type === 'percent' ? pr.value + '%' : fmtRp(pr.value)}</td>
                  <td>${fmtRp(pr.minSpend)}</td>
                  <td>${esc(pr.category)}</td>
                  <td><span class="badge ${pr.active ? 'badge-success' : 'badge-slate'}" style="cursor:pointer;" onclick="togglePromo('${pr.id}')">${pr.active ? 'Aktif' : 'Nonaktif'}</span></td>
                  <td class="text-right"><button class="btn btn-danger-soft btn-sm" onclick="deletePromo('${pr.id}')">${ICONS.trash}</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `}
  `;
}

function openMemberFormModal() {
  openModal(`
    <div class="modal-header"><h3>Tambah Member Baru</h3><button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      <div class="field"><label>Nama Lengkap</label><input class="input" id="m-name" /></div>
      <div class="field"><label>No. HP (WhatsApp)</label><input class="input" id="m-phone" placeholder="0812..." /></div>
      <div class="field"><label>Email (Opsional)</label><input class="input" id="m-email" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveNewMember()">Simpan Member</button>
    </div>
  `, 'modal-sm');
}

function saveNewMember() {
  const name = document.getElementById('m-name').value.trim();
  const phone = document.getElementById('m-phone').value.trim();
  if (!name || !phone) return toast('Nama dan No. HP wajib diisi', 'warning');
  const code = `MBR-${String(db.members.length + 1).padStart(3, '0')}`;
  db.members.push({ id: 'm-' + Date.now(), code, name, phone, email: document.getElementById('m-email').value.trim(), points: 0, totalSpent: 0, joinedAt: new Date().toISOString() });
  saveDb(); closeModal(); toast(`Member ${name} (${code}) ditambahkan`, 'success'); renderStaffShell();
}

function deleteMember(id) {
  if (!confirm('Hapus member ini?')) return;
  db.members = db.members.filter(x => x.id !== id);
  saveDb(); renderStaffShell();
}

function openPromoFormModal() {
  openModal(`
    <div class="modal-header"><h3>Tambah Promo Khusus Member</h3><button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      <div class="form-grid-2">
        <div class="field"><label>Kode Promo</label><input class="input" id="pr-code" placeholder="KOPI20" /></div>
        <div class="field"><label>Nama Promo</label><input class="input" id="pr-name" placeholder="Diskon Member 20%" /></div>
      </div>
      <div class="form-grid-3">
        <div class="field"><label>Tipe</label><select class="select" id="pr-type"><option value="percent">Persen (%)</option><option value="fixed">Nominal (Rp)</option></select></div>
        <div class="field"><label>Nilai</label><input class="input" type="number" id="pr-val" value="10" /></div>
        <div class="field"><label>Min. Belanja</label><input class="input" type="number" id="pr-min" value="30000" /></div>
      </div>
      <div class="field"><label>Berlaku untuk Kategori</label><select class="select" id="pr-cat">${CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('')}</select></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveNewPromo()">Simpan Promo</button>
    </div>
  `);
}

function saveNewPromo() {
  const code = document.getElementById('pr-code').value.trim().toUpperCase();
  const name = document.getElementById('pr-name').value.trim();
  if (!code || !name) return toast('Kode dan nama promo wajib diisi', 'warning');
  db.promos.push({
    id: 'pr-' + Date.now(), code, name,
    type: document.getElementById('pr-type').value,
    value: Number(document.getElementById('pr-val').value) || 0,
    minSpend: Number(document.getElementById('pr-min').value) || 0,
    category: document.getElementById('pr-cat').value,
    active: true, memberOnly: true, desc: `Promo khusus member min. ${fmtRp(Number(document.getElementById('pr-min').value) || 0)}`
  });
  saveDb(); closeModal(); toast('Promo member ditambahkan', 'success'); renderStaffShell();
}

function togglePromo(id) {
  const p = db.promos.find(x => x.id === id);
  if (p) p.active = !p.active;
  saveDb(); renderStaffShell();
}

function deletePromo(id) {
  if (!confirm('Hapus promo ini?')) return;
  db.promos = db.promos.filter(x => x.id !== id);
  saveDb(); renderStaffShell();
}

// ==========================================================================
// 11. VOID AUDIT LOG, EMPLOYEES & SETTINGS (QRIS, GOOGLE DRIVE, RESET DATA)
// ==========================================================================
function renderVoidsView() {
  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Log Audit Pembatalan Order (Void)</h3>
          <p class="muted" style="font-size:12px;">Untuk membatalkan transaksi yang sudah dibayar, buka menu <strong>Pesanan &amp; Tracking</strong> lalu klik tombol <strong>Void</strong>.</p>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="navigate('orders')">Buka Pesanan</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Waktu Void</th><th>ID Order</th><th>Item Dikembalikan</th><th>Alasan</th><th>Admin</th><th class="text-right">Nominal Reversal</th></tr></thead>
          <tbody>
            ${db.voidLogs.length === 0 ? `<tr><td colspan="6" class="text-center muted" style="padding:26px;">Belum ada pembatalan order.</td></tr>` :
              db.voidLogs.map(v => `
                <tr>
                  <td>${fmtDateTime(v.date)}</td>
                  <td class="fw-700">${esc(v.orderId)}</td>
                  <td style="font-size:12px;">${esc(v.itemsSummary)}</td>
                  <td>${esc(v.reason)}</td>
                  <td>${esc(v.by)}</td>
                  <td class="text-right text-danger fw-700">-${fmtRp(v.amount)}</td>
                </tr>
              `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderEmployeesView() {
  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Manajemen ID &amp; Password Karyawan</h3>
          <p class="muted" style="font-size:12px;">Admin dapat menambah, mengubah password, atau menonaktifkan akun Kasir &amp; Admin.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="openEmployeeModal()">+ Tambah Karyawan</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID / Username</th><th>Nama Lengkap</th><th>Role</th><th>Status</th><th class="text-right">Aksi</th></tr></thead>
          <tbody>
            ${db.users.map(u => `
              <tr>
                <td class="fw-700">${esc(u.username)}</td>
                <td>${esc(u.name)}</td>
                <td><span class="badge ${u.role === 'admin' ? 'badge-teal' : 'badge-slate'}">${u.role === 'admin' ? 'Admin' : 'Kasir'}</span></td>
                <td><span class="badge ${u.active ? 'badge-success' : 'badge-danger'}">${u.active ? 'Aktif' : 'Nonaktif'}</span></td>
                <td class="text-right">
                  <button class="btn btn-secondary btn-sm" onclick="openEmployeeModal('${u.id}')">Edit / Reset PW</button>
                  ${u.id !== session.userId ? `<button class="btn btn-danger-soft btn-sm" onclick="deleteEmployee('${u.id}')">${ICONS.trash}</button>` : ''}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openEmployeeModal(id = null) {
  const u = id ? db.users.find(x => x.id === id) : null;
  openModal(`
    <div class="modal-header"><h3>${u ? 'Edit Karyawan' : 'Tambah Karyawan'}</h3><button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      <div class="field"><label>Nama Lengkap</label><input class="input" id="emp-name" value="${esc(u?.name || '')}" /></div>
      <div class="form-grid-2">
        <div class="field"><label>ID Login / Username</label><input class="input" id="emp-user" value="${esc(u?.username || '')}" /></div>
        <div class="field"><label>Role</label>
          <select class="select" id="emp-role">
            <option value="kasir" ${u?.role === 'kasir' ? 'selected' : ''}>Kasir</option>
            <option value="admin" ${u?.role === 'admin' ? 'selected' : ''}>Admin / Owner</option>
          </select>
        </div>
      </div>
      <div class="field"><label>Password</label><input class="input" id="emp-pass" type="text" value="${esc(u?.password || '')}" placeholder="Atur password karyawan" /></div>
      <label style="display:flex;align-items:center;gap:8px;font-size:13px;">
        <input type="checkbox" id="emp-active" ${u ? (u.active ? 'checked' : '') : 'checked'} /> Akun Aktif
      </label>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-primary" onclick="saveEmployee('${id || ''}')">Simpan</button>
    </div>
  `, 'modal-sm');
}

function saveEmployee(id) {
  const name = document.getElementById('emp-name').value.trim();
  const username = document.getElementById('emp-user').value.trim();
  const password = document.getElementById('emp-pass').value;
  if (!name || !username || !password) return toast('Semua field karyawan wajib diisi', 'warning');
  const payload = {
    name, username, password,
    role: document.getElementById('emp-role').value,
    active: document.getElementById('emp-active').checked
  };
  if (id) {
    const idx = db.users.findIndex(x => x.id === id);
    if (idx > -1) db.users[idx] = { ...db.users[idx], ...payload };
  } else {
    db.users.push({ id: 'u-' + Date.now(), ...payload });
  }
  saveDb(); closeModal(); toast('Data karyawan disimpan', 'success'); renderStaffShell();
}

function deleteEmployee(id) {
  if (!confirm('Hapus akun karyawan ini?')) return;
  db.users = db.users.filter(x => x.id !== id);
  saveDb(); renderStaffShell();
}

function renderSettingsView() {
  const s = db.settings;
  const gasSnippet = `// Paste ke https://script.google.com -> Deploy Web App (Anyone)
const FOLDER_ID = '${esc(s.driveFolderId || 'GANTI_DENGAN_FOLDER_ID_DRIVE')}';
function doPost(e) {
  const p = JSON.parse(e.postData.contents);
  let mime = p.mimeType || 'image/jpeg', b64 = p.data;
  if (b64.includes(',')) { b64 = b64.split(',')[1]; }
  const folder = DriveApp.getFolderById(p.folderId || FOLDER_ID);
  const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(b64), mime, p.filename));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const id = file.getId();
  return ContentService.createTextOutput(JSON.stringify({
    success: true, fileId: id, lh3Url: 'https://lh3.googleusercontent.com/d/' + id
  })).setMimeType(ContentService.MimeType.JSON);
}`;

  return `
    <div class="charts-grid-equal">
      <div class="card">
        <div class="card-header"><h3 class="card-title">Profil Usaha &amp; Kop Surat</h3></div>
        <div class="field"><label>Nama Brand / Coffee Shop</label><input class="input" id="set-name" value="${esc(s.storeName)}" /></div>
        <div class="field"><label>Nama Badan Usaha (Kop Surat PDF)</label><input class="input" id="set-legal" value="${esc(s.legalName)}" /></div>
        <div class="field"><label>Alamat Lengkap</label><input class="input" id="set-addr" value="${esc(s.address)}" /></div>
        <div class="form-grid-2">
          <div class="field"><label>Telepon / WA</label><input class="input" id="set-phone" value="${esc(s.phone)}" /></div>
          <div class="field"><label>Email</label><input class="input" id="set-email" value="${esc(s.email)}" /></div>
        </div>
        <div class="form-grid-2">
          <div class="field"><label>NPWP</label><input class="input" id="set-npwp" value="${esc(s.npwp)}" /></div>
          <div class="field"><label>Nama Owner (Tanda Tangan)</label><input class="input" id="set-owner" value="${esc(s.ownerName)}" /></div>
        </div>
        <div class="form-grid-2">
          <div class="field"><label>Jumlah Meja QR</label><input class="input" type="number" id="set-tables" value="${s.tableCount}" /></div>
          <div class="field"><label>Tarif Pajak PPN (%)</label><input class="input" type="number" id="set-tax" value="${s.taxRate}" /></div>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;margin-bottom:14px;">
          <input type="checkbox" id="set-tax-on" ${s.taxEnabled ? 'checked' : ''} /> Aktifkan Pajak PPN di Transaksi
        </label>
        <button class="btn btn-primary" onclick="saveStoreSettings()">Simpan Profil &amp; Kop Surat</button>
      </div>

      <div style="display:flex;flex-direction:column;gap:18px;">
        <div class="card">
          <div class="card-header"><h3 class="card-title">Logo Outlet &amp; Tampilan Dashboard</h3></div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px;">
            <div style="width:68px;height:68px;border-radius:14px;background:var(--teal-500);color:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1px solid var(--border-color);flex-shrink:0;">
              ${outletLogoUrl() ? `<img id="settings-logo-preview" src="${esc(outletLogoUrl())}" class="outlet-logo-img" alt="Logo Outlet" />` : `<span id="settings-logo-fallback">${ICONS.coffee}</span>`}
            </div>
            <div style="flex:1;min-width:180px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <label class="btn btn-primary btn-sm" style="cursor:pointer;" for="logo-file-input">${ICONS.upload} Upload Logo Outlet</label>
                <input type="file" id="logo-file-input" accept="image/*" class="hidden" onchange="handleOutletLogoUpload(this)" />
                ${outletLogoUrl() ? `<button class="btn btn-danger-soft btn-sm" onclick="resetOutletLogo()">Hapus Logo</button>` : ''}
              </div>
              <div class="muted" style="font-size:11.5px;margin-top:6px;">Otomatis terintegrasi di <strong>Sidebar Dashboard</strong>, <strong>Struk Thermal</strong>, <strong>Kop Surat PDF</strong>, dan <strong>Label Stiker Cup</strong>.</div>
            </div>
          </div>

          <div style="border-top:1px solid var(--border-color);padding-top:12px;margin-top:8px;">
            <div class="fw-700" style="font-size:13px;margin-bottom:8px;">Notifikasi Suara</div>
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;margin-bottom:10px;">
              <input type="checkbox" id="set-sound-on" ${s.soundEnabled !== false ? 'checked' : ''} onchange="toggleSoundEnabled(this.checked)" /> Aktifkan suara saat ada order QR baru &amp; transaksi sukses
            </label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-secondary btn-sm" onclick="playSound('order', true)">🔊 Tes Suara Order QR</button>
              <button class="btn btn-secondary btn-sm" onclick="playSound('success', true)">🔔 Tes Suara Sukses</button>
            </div>
          </div>

          <div style="border-top:1px solid var(--border-color);padding-top:12px;margin-top:14px;">
            <div class="fw-700" style="font-size:13px;margin-bottom:8px;">Ukuran Default Stiker Label Cup (mm)</div>
            <div class="form-grid-2">
              <div class="field" style="margin-bottom:8px;"><label>Lebar (mm)</label><input class="input" type="number" id="set-lbl-w" min="30" max="120" value="${s.labelWidthMm || 50}" /></div>
              <div class="field" style="margin-bottom:8px;"><label>Tinggi (mm)</label><input class="input" type="number" id="set-lbl-h" min="20" max="100" value="${s.labelHeightMm || 30}" /></div>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;margin-bottom:10px;">
              <input type="checkbox" id="set-lbl-logo" ${s.labelShowLogo !== false ? 'checked' : ''} /> Tampilkan logo outlet pada stiker cup
            </label>
            <button class="btn btn-secondary btn-sm" onclick="saveLabelDefaults()">Simpan Ukuran Label</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Upload Gambar QRIS Pembayaran</h3></div>
          <div class="qris-box" style="padding:12px;">
            <img id="settings-qris-preview" src="${esc(s.qrisLh3Url || s.qrisImage)}" alt="QRIS" style="max-height:190px;" />
            <label class="btn btn-primary btn-sm" style="margin-top:8px;cursor:pointer;" for="qris-file-input">
              ${ICONS.upload} Upload Gambar QRIS Baru
            </label>
            <input type="file" id="qris-file-input" accept="image/*" class="hidden" onchange="handleQrisUpload(this)" />
            <div class="muted" style="font-size:11px;margin-top:6px;">Otomatis tampil di modal pembayaran Kasir &amp; Customer Mode</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Integrasi Google Sheets &amp; Google Drive (lh3)</h3>
            <span class="badge ${s.driveScriptUrl ? 'badge-success' : 'badge-slate'}">${s.driveScriptUrl ? 'Terhubung' : 'Belum Konek'}</span>
          </div>
          <div class="field"><label>Google Apps Script Web App URL (berakhiran /exec)</label><input class="input" id="set-gas-url" value="${esc(s.driveScriptUrl)}" placeholder="https://script.google.com/macros/s/.../exec" /></div>
          <div class="field"><label>Google Spreadsheet ID (Database Transaksi, Stok, Cashflow)</label><input class="input" id="set-sheet-id" value="${esc(s.spreadsheetId || '1uimzpRgE3BCXFixanFAeF_GuujO96NzGDcH5OVITlgQ')}" placeholder="1uimzpRgE3BCXFixanFAeF_GuujO96NzGDcH5OVITlgQ" /></div>
          <div class="field"><label>Google Drive Folder ID (Khusus Foto Produk &amp; QRIS — opsional)</label><input class="input" id="set-folder-id" value="${esc(s.driveFolderId)}" placeholder="Kode setelah /folders/ (bukan link Spreadsheet)" /></div>
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;margin-bottom:12px;">
            <input type="checkbox" id="set-auto-sync" ${s.autoSyncSheets !== false ? 'checked' : ''} /> Sinkronisasi otomatis ke Google Sheets setiap ada perubahan data
          </label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button class="btn btn-primary btn-sm" onclick="saveDriveSettings()">Simpan Koneksi</button>
            <button class="btn btn-secondary btn-sm" onclick="syncPushToSheets(false)">Kirim Data ke Sheets ↑</button>
            <button class="btn btn-secondary btn-sm" onclick="syncPullFromSheets(false)">Ambil Data dari Sheets ↓</button>
            <button class="btn btn-ghost btn-sm" onclick="testSheetsConnection()">Tes Koneksi</button>
          </div>
          <div class="muted" style="font-size:11.5px;margin-bottom:8px;">
            Sinkron terakhir: <strong>${s.lastSyncAt ? fmtDateTime(s.lastSyncAt) : 'Belum pernah'}</strong>
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:var(--teal-50);border:1px solid var(--teal-200);font-size:11.5px;color:var(--teal-800);">
            Gunakan file <strong>google-apps-script/Code.gs</strong> terbaru lalu deploy ulang (<strong>Manage deployments → Edit → New version → Deploy</strong>).
          </div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:18px;border-color:#fecaca;">
      <div class="card-header">
        <div>
          <h3 class="card-title text-danger">Reset Data Sistem (Admin Only)</h3>
          <p class="muted" style="font-size:12px;">Tindakan ini permanen. Gunakan dengan hati-hati.</p>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-danger-soft" onclick="openResetDataModal('transactions')">Reset Transaksi &amp; Cashflow Saja</button>
        <button class="btn btn-secondary" onclick="openResetDataModal('demo')">Kembalikan Data Demo Awal</button>
        <button class="btn btn-danger" onclick="openResetDataModal('all')">Reset Semua Data Kosong</button>
      </div>
    </div>
  `;
}

function saveStoreSettings() {
  db.settings.storeName = document.getElementById('set-name').value.trim() || 'BarraPOS Coffee Shop';
  db.settings.legalName = document.getElementById('set-legal').value.trim();
  db.settings.address = document.getElementById('set-addr').value.trim();
  db.settings.phone = document.getElementById('set-phone').value.trim();
  db.settings.email = document.getElementById('set-email').value.trim();
  db.settings.npwp = document.getElementById('set-npwp').value.trim();
  db.settings.ownerName = document.getElementById('set-owner').value.trim();
  db.settings.tableCount = Math.max(1, Number(document.getElementById('set-tables').value) || 12);
  db.settings.taxRate = Math.max(0, Number(document.getElementById('set-tax').value) || 0);
  db.settings.taxEnabled = document.getElementById('set-tax-on').checked;
  saveDb();
  toast('Pengaturan profil toko disimpan', 'success');
  renderStaffShell();
}

function saveDriveSettings() {
  db.settings.driveScriptUrl = document.getElementById('set-gas-url').value.trim();
  db.settings.spreadsheetId = document.getElementById('set-sheet-id').value.trim();
  db.settings.driveFolderId = document.getElementById('set-folder-id').value.trim();
  db.settings.autoSyncSheets = document.getElementById('set-auto-sync').checked;
  saveDb(true);
  toast('Pengaturan Google Sheets & Drive disimpan!', 'success');
  renderStaffShell();
}

async function testSheetsConnection() {
  const url = (db.settings.driveScriptUrl || '').trim();
  if (!url) return toast('Isi dan simpan Web App URL (/exec) terlebih dahulu', 'warning');
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'ping', spreadsheetId: db.settings.spreadsheetId || '' })
    });
    const json = await resp.json();
    if (json.success) {
      toast(`Terhubung ke Spreadsheet: ${json.spreadsheetName || json.spreadsheetId}`, 'success');
    } else {
      toast('Gagal konek: ' + (json.error || 'Respons tidak valid'), 'error');
    }
  } catch (err) {
    toast('Gagal menghubungi Apps Script: ' + err.message, 'error');
  }
}

async function syncPushToSheets(silent = false) {
  const url = (db.settings.driveScriptUrl || '').trim();
  if (!url) {
    if (!silent) toast('Isi dan simpan Web App URL (/exec) terlebih dahulu', 'warning');
    return;
  }
  if (!silent) toast('Mengirim data ke Google Sheets...', 'default');
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'sync_push',
        spreadsheetId: db.settings.spreadsheetId || '',
        db
      })
    });
    const json = await resp.json();
    if (json.success) {
      db.settings.lastSyncAt = json.updatedAt || new Date().toISOString();
      saveDb(true);
      if (!silent) {
        toast(`Berhasil sinkron ke Spreadsheet: ${json.spreadsheetName || 'Google Sheets'}!`, 'success');
        if (ui.route === 'settings') renderStaffShell();
      }
    } else if (!silent) {
      toast('Gagal push ke Sheets: ' + (json.error || 'Pastikan Code.gs sudah di-deploy ulang'), 'error');
    }
  } catch (err) {
    if (!silent) toast('Gagal menghubungi Apps Script: ' + err.message, 'error');
  }
}

async function syncPullFromSheets(silent = false) {
  const url = (db.settings.driveScriptUrl || '').trim();
  if (!url) {
    if (!silent) toast('Isi dan simpan Web App URL (/exec) terlebih dahulu', 'warning');
    return;
  }
  if (!silent) toast('Mengambil data terbaru dari Google Sheets...', 'default');
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'sync_pull',
        spreadsheetId: db.settings.spreadsheetId || ''
      })
    });
    const json = await resp.json();
    if (json.success && json.empty) {
      if (!silent) toast(json.message || 'Spreadsheet masih kosong.', 'warning');
      return;
    }
    if (json.success && json.db) {
      const localScriptUrl = db.settings.driveScriptUrl;
      const localSheetId = db.settings.spreadsheetId;
      const localFolderId = db.settings.driveFolderId;
      db = json.db;
      db.settings = db.settings || {};
      if (!db.settings.driveScriptUrl) db.settings.driveScriptUrl = localScriptUrl;
      if (!db.settings.spreadsheetId) db.settings.spreadsheetId = localSheetId;
      if (!db.settings.driveFolderId) db.settings.driveFolderId = localFolderId;
      db.settings.lastSyncAt = json.updatedAt || new Date().toISOString();
      saveDb(true);
      if (!silent) toast('Data terbaru berhasil ditarik dari Google Sheets!', 'success');
      renderApp();
    } else if (!silent) {
      toast('Gagal pull dari Sheets: ' + (json.error || 'Respons tidak valid'), 'error');
    }
  } catch (err) {
    if (!silent) toast('Gagal menghubungi Apps Script: ' + err.message, 'error');
  }
}

async function handleQrisUpload(input) {
  const file = input.files?.[0];
  if (!file) return;
  const res = await uploadImageToDrive(file, 'qris');
  db.settings.qrisImage = res.image;
  db.settings.qrisLh3Url = res.lh3Url;
  saveDb();
  const prev = document.getElementById('settings-qris-preview');
  if (prev) prev.src = res.lh3Url || res.image;
  toast('Gambar QRIS berhasil diperbarui!', 'success');
}

function openResetDataModal(mode) {
  const labels = {
    transactions: 'Reset semua Transaksi, Cashflow, dan Log Void (Menu & Member tetap aman)',
    demo: 'Kembalikan seluruh aplikasi ke Data Demo Awal BarraPOS',
    all: 'Hapus seluruh Transaksi, Cashflow, Member, dan Promo (Menu & Akun Admin tetap)'
  };
  openModal(`
    <div class="modal-header"><h3 class="text-danger">Konfirmasi Reset Data</h3><button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button></div>
    <div class="modal-body">
      <p style="font-size:13.5px;margin-bottom:12px;">Anda akan menjalankan: <strong>${labels[mode]}</strong></p>
      <div class="field">
        <label>Ketik <strong>RESET</strong> untuk melanjutkan</label>
        <input class="input" id="reset-confirm-input" placeholder="RESET" />
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn btn-danger" onclick="executeResetData('${mode}')">Eksekusi Reset</button>
    </div>
  `, 'modal-sm');
}

function executeResetData(mode) {
  if ((document.getElementById('reset-confirm-input')?.value || '').trim() !== 'RESET') {
    return toast('Ketik kata RESET dengan huruf besar untuk konfirmasi', 'warning');
  }
  if (mode === 'transactions') {
    db.orders = [];
    db.cashflow = [];
    db.voidLogs = [];
  } else if (mode === 'demo') {
    db = createSeedData();
  } else if (mode === 'all') {
    db.orders = [];
    db.cashflow = [];
    db.voidLogs = [];
    db.members = [];
    db.promos = [];
  }
  saveDb();
  closeModal();
  toast('Reset data berhasil dijalankan', 'success');
  renderStaffShell();
}

// ==========================================================================
// Bootstrap
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  if (detectTableFromUrl()) {
    ui.selectedTable = detectTableFromUrl();
    ui.authMode = 'customer';
  }
  renderApp();
});

// ==========================================================================
// 12. V2 FEATURES:
//     - Outlet Logo Integration (Dashboard, Receipt, Kop Surat, Cup Label)
//     - Web Audio API Sound Notifications (QR Order & Checkout Success)
//     - Low-Stock Ingredient Reminder Banner & Modal
//     - Customizable Cup Sticker Label Printer
//     - Menu Engineering & COGS Health Matrix (Kasavana & Smith)
// ==========================================================================

function outletLogoUrl() {
  return (db.settings && (db.settings.logoLh3Url || db.settings.logoImage)) || '';
}

function renderBrandLogoInner() {
  const logo = outletLogoUrl();
  if (logo) return `<img src="${esc(logo)}" class="outlet-logo-img" alt="Logo" />`;
  return ICONS.coffee;
}

async function handleOutletLogoUpload(input) {
  const file = input.files?.[0];
  if (!file) return;
  toast('Mengunggah logo outlet...', 'default');
  const res = await uploadImageToDrive(file, 'logo');
  db.settings.logoImage = res.image;
  db.settings.logoLh3Url = res.lh3Url;
  saveDb();
  toast(res.live ? 'Logo outlet tersimpan di Google Drive & aktif di seluruh tampilan!' : 'Logo outlet berhasil diperbarui di Dashboard, Struk & Label Cup!', 'success');
  renderStaffShell();
}

function resetOutletLogo() {
  if (!confirm('Kembalikan ke logo default BarraPOS?')) return;
  db.settings.logoImage = '';
  db.settings.logoLh3Url = '';
  saveDb();
  toast('Logo dikembalikan ke default.', 'success');
  renderStaffShell();
}

function saveLabelDefaults() {
  const w = Math.max(30, Math.min(120, Number(document.getElementById('set-lbl-w')?.value) || 50));
  const h = Math.max(20, Math.min(100, Number(document.getElementById('set-lbl-h')?.value) || 30));
  const showLogo = document.getElementById('set-lbl-logo')?.checked !== false;
  db.settings.labelWidthMm = w;
  db.settings.labelHeightMm = h;
  db.settings.labelShowLogo = showLogo;
  saveDb();
  toast(`Ukuran default label cup disimpan: ${w}×${h} mm`, 'success');
}

// --- Web Audio API Sound Engine (Zero external MP3 required) ---
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playTone(ctx, freq, startOffset, duration, volume = 0.14, type = 'sine') {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
  gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + startOffset + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.02);
}

function playSound(kind = 'success', force = false) {
  if (!force && db.settings && db.settings.soundEnabled === false) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (kind === 'order') {
      // Friendly 3-note cafe bell chime for incoming barcode table orders
      playTone(ctx, 587.33, 0, 0.18, 0.16, 'triangle');     // D5
      playTone(ctx, 783.99, 0.16, 0.18, 0.16, 'triangle');  // G5
      playTone(ctx, 1046.50, 0.32, 0.34, 0.18, 'sine');     // C6
    } else {
      // Clean 2-note success ding for completed transaction
      playTone(ctx, 659.25, 0, 0.14, 0.12, 'sine');         // E5
      playTone(ctx, 987.77, 0.12, 0.28, 0.14, 'sine');      // B5
    }
  } catch (e) { /* browser autoplay guard */ }
}

function toggleSoundEnabled(val) {
  db.settings.soundEnabled = typeof val === 'boolean' ? val : (db.settings.soundEnabled === false);
  saveDb();
  if (db.settings.soundEnabled) playSound('success', true);
  toast(db.settings.soundEnabled ? 'Notifikasi suara diaktifkan' : 'Notifikasi suara dibisukan (mute)', 'success');
  if (session?.mode === 'staff') renderStaffShell();
}

// --- Low Stock Ingredient Reminder ---
function getLowStockIngredients() {
  return (db.ingredients || []).filter(i => i.stock <= i.minStock * 1.15);
}

function buildStockReminderBanner() {
  const lows = getLowStockIngredients();
  if (!lows.length) return '';
  const critical = lows.filter(i => i.stock <= i.minStock).length;
  return `
    <div class="stock-reminder-banner">
      <div class="stock-reminder-left">
        <span class="pulse-dot"></span>
        <div>
          <strong>Reminder Bahan Baku!</strong> ${critical > 0 ? `${critical} bahan di bawah batas minimum` : `${lows.length} bahan mendekati batas minimum`}:
          <span>${lows.slice(0, 3).map(i => `${esc(i.name)} (${i.stock} ${esc(i.unit)})`).join(', ')}${lows.length > 3 ? ` +${lows.length - 3} lainnya` : ''}</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" onclick="openLowStockModal()">Lihat Daftar</button>
        <button class="btn btn-danger btn-sm" onclick="ui.inventoryTab='ingredients';navigate('inventory')">Restock Sekarang</button>
      </div>
    </div>
  `;
}

function openLowStockModal() {
  const lows = getLowStockIngredients();
  openModal(`
    <div class="modal-header">
      <h3>Reminder Bahan Baku Akan Habis (${lows.length})</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      ${lows.length === 0 ? `<p class="text-success fw-700 text-center">Semua bahan baku dalam kondisi aman!</p>` : `
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${lows.map(i => {
            const isCrit = i.stock <= i.minStock;
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid ${isCrit ? '#fecaca' : '#fde68a'};background:${isCrit ? '#fef2f2' : '#fffbeb'};border-radius:10px;">
                <div>
                  <div class="fw-700">${esc(i.name)}</div>
                  <div class="muted" style="font-size:11.5px;">Batas minimum: ${i.minStock} ${esc(i.unit)}</div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="badge ${isCrit ? 'badge-danger' : 'badge-warning'}">${i.stock} ${esc(i.unit)}</span>
                  <button class="btn btn-primary btn-sm" onclick="closeModal();openRestockModal('${i.id}')">Restock</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Tutup</button>
    </div>
  `, 'modal-sm');
}

// --- Customizable Cup Sticker Label Printer ---
let labelDraft = { orderId: null, widthMm: 50, heightMm: 30, showLogo: true };

function openCupLabelModal(orderId) {
  const o = db.orders.find(x => x.id === orderId);
  if (!o) return;
  labelDraft = {
    orderId,
    widthMm: db.settings.labelWidthMm || 50,
    heightMm: db.settings.labelHeightMm || 30,
    showLogo: db.settings.labelShowLogo !== false
  };
  renderCupLabelModal();
}

function buildCupLabelsHtml(o, widthMm, heightMm, showLogo) {
  const logo = showLogo ? outletLogoUrl() : '';
  const timeStr = new Date(o.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const totalCups = o.items.reduce((s, it) => s + it.qty, 0);
  let cupIdx = 0;
  const labels = [];

  o.items.forEach(it => {
    for (let c = 0; c < it.qty; c++) {
      cupIdx += 1;
      const noteText = it.note || o.orderNote || '';
      labels.push(`
        <div class="cup-label" style="--lbl-w:${widthMm}mm;--lbl-h:${heightMm}mm;">
          <div class="cup-label-top">
            <div class="cup-label-brand">
              ${logo ? `<img class="cup-label-logo" src="${esc(logo)}" alt="" />` : ''}
              <span class="cup-label-store">${esc(db.settings.storeName.toUpperCase())}</span>
            </div>
            <span class="cup-label-table">${esc(o.tableNo.toUpperCase())}</span>
          </div>
          <div class="cup-label-mid">
            <div class="cup-label-item">${esc(it.name)}</div>
            ${noteText ? `<div class="cup-label-note">★ ${esc(noteText)}</div>` : ''}
          </div>
          <div class="cup-label-foot">
            <span>${esc(o.customerName || 'Tamu')} • ${timeStr}</span>
            <span class="cup-label-count">CUP ${cupIdx}/${totalCups}</span>
          </div>
        </div>
      `);
    }
  });

  return `<div class="cup-label-sheet">${labels.join('')}</div>`;
}

function setLabelPreset(w, h) {
  labelDraft.widthMm = w;
  labelDraft.heightMm = h;
  renderCupLabelModal();
}

function renderCupLabelModal() {
  const o = db.orders.find(x => x.id === labelDraft.orderId);
  if (!o) return;
  const presets = [[40, 30], [50, 30], [58, 40], [60, 40], [80, 50]];
  const totalCups = o.items.reduce((s, it) => s + it.qty, 0);

  openModal(`
    <div class="modal-header">
      <h3>Cetak Stiker Label Cup — ${esc(o.id)} (${totalCups} cup)</h3>
      <button class="btn btn-ghost btn-icon" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="field" style="margin-bottom:8px;">
        <label>Pilih Ukuran Preset Thermal Label</label>
        <div class="preset-grid">
          ${presets.map(([w, h]) => `
            <button type="button" class="pill ${labelDraft.widthMm == w && labelDraft.heightMm == h ? 'active' : ''}" onclick="setLabelPreset(${w},${h})">${w}×${h} mm</button>
          `).join('')}
        </div>
      </div>

      <div class="form-grid-3" style="margin-bottom:12px;">
        <div class="field" style="margin-bottom:0;">
          <label>Lebar Custom (mm)</label>
          <input class="input" type="number" min="30" max="120" value="${labelDraft.widthMm}" onchange="labelDraft.widthMm=Math.max(30,Math.min(120,Number(this.value)||50));renderCupLabelModal()" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Tinggi Custom (mm)</label>
          <input class="input" type="number" min="20" max="100" value="${labelDraft.heightMm}" onchange="labelDraft.heightMm=Math.max(20,Math.min(100,Number(this.value)||30));renderCupLabelModal()" />
        </div>
        <div class="field" style="margin-bottom:0;justify-content:flex-end;">
          <label style="display:flex;align-items:center;gap:6px;padding:10px 0;cursor:pointer;">
            <input type="checkbox" ${labelDraft.showLogo ? 'checked' : ''} onchange="labelDraft.showLogo=this.checked;renderCupLabelModal()" /> Logo Outlet
          </label>
        </div>
      </div>

      <div class="cup-label-preview-wrap">
        ${buildCupLabelsHtml(o, labelDraft.widthMm, labelDraft.heightMm, labelDraft.showLogo)}
      </div>
      <div class="muted text-center" style="font-size:11.5px;margin-top:8px;">Ukuran aktif: <strong>${labelDraft.widthMm}×${labelDraft.heightMm} mm</strong> • Otomatis 1 stiker per cup (${totalCups} stiker)</div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Tutup</button>
      <button class="btn btn-secondary" onclick="db.settings.labelWidthMm=labelDraft.widthMm;db.settings.labelHeightMm=labelDraft.heightMm;db.settings.labelShowLogo=labelDraft.showLogo;saveDb();toast('Ukuran default label disimpan!','success')">Simpan Ukuran Default</button>
      <button class="btn btn-primary" onclick="printCupLabels()">${ICONS.printer} Cetak ${totalCups} Stiker</button>
    </div>
  `, 'modal-lg');
}

function printCupLabels() {
  const o = db.orders.find(x => x.id === labelDraft.orderId);
  if (!o) return;
  const { widthMm, heightMm, showLogo } = labelDraft;
  const styleTag = `<style>@page { size: ${widthMm}mm ${heightMm}mm; margin: 0; }</style>`;
  printElement(styleTag + buildCupLabelsHtml(o, widthMm, heightMm, showLogo));
}

// --- Menu Engineering & COGS Health Matrix (Kasavana & Smith) ---
function computeMenuEngineering() {
  const now = new Date();
  const validOrders = db.orders.filter(o => {
    if (o.status === 'void') return false;
    if (ui.reportPeriod === 'today') return isSameDay(o.createdAt, now);
    if (ui.reportPeriod === 'month') {
      const d = new Date(o.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }
    return true;
  });

  const qtyByProd = {};
  validOrders.forEach(o => o.items.forEach(it => {
    qtyByProd[it.productId] = (qtyByProd[it.productId] || 0) + it.qty;
  }));

  const items = db.products.map(p => {
    const qty = qtyByProd[p.id] || 0;
    const price = Number(p.price) || 0;
    const hpp = Number(p.hpp) || 0;
    const cm = price - hpp;
    const cogsPct = price > 0 ? (hpp / price) * 100 : 0;
    const revenue = qty * price;
    const totalCogs = qty * hpp;
    const totalProfit = qty * cm;
    return { id: p.id, name: p.name, category: p.category, qty, price, hpp, cm, cogsPct, revenue, totalCogs, totalProfit };
  });

  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  const totalRevenue = items.reduce((s, i) => s + i.revenue, 0);
  const totalCogs = items.reduce((s, i) => s + i.totalCogs, 0);
  const totalProfit = items.reduce((s, i) => s + i.totalProfit, 0);
  const avgCogsPct = totalRevenue > 0 ? (totalCogs / totalRevenue) * 100 : (items.reduce((s, i) => s + i.cogsPct, 0) / Math.max(1, items.length));

  // Benchmarks: 70% average popularity rule, weighted average contribution margin
  const popBenchmark = totalQty > 0 ? (100 / Math.max(1, items.length)) * 0.7 : 0;
  const cmBenchmark = totalQty > 0 ? totalProfit / totalQty : (items.reduce((s, i) => s + i.cm, 0) / Math.max(1, items.length));

  items.forEach(i => {
    i.popPct = totalQty > 0 ? (i.qty / totalQty) * 100 : 0;
    const highPop = totalQty > 0 ? i.popPct >= popBenchmark : false;
    const highProfit = i.cm >= cmBenchmark;
    if (highPop && highProfit) {
      i.quadrant = 'star';
      i.qLabel = '⭐ Star';
      i.advice = 'Menu unggulan! Pertahankan kualitas & jadikan menu andalan promo.';
    } else if (highPop && !highProfit) {
      i.quadrant = 'plowhorse';
      i.qLabel = '🐴 Plowhorse';
      i.advice = 'Laris tapi margin tipis. Naikkan harga perlahan atau efisiensi takaran resep.';
    } else if (!highPop && highProfit) {
      i.quadrant = 'puzzle';
      i.qLabel = '🧩 Puzzle';
      i.advice = 'Margin tinggi tapi kurang laku. Gencarkan upsell kasir & banner promo.';
    } else {
      i.quadrant = 'dog';
      i.qLabel = '🐶 Dog';
      i.advice = 'Kurang laku & margin rendah. Pertimbangkan re-formula atau hapus dari menu.';
    }
  });

  return { items, totalQty, totalRevenue, totalCogs, totalProfit, avgCogsPct, popBenchmark, cmBenchmark };
}

function buildMenuMatrixSvg(data) {
  const { items, popBenchmark, cmBenchmark } = data;
  const w = 620, h = 280, padL = 62, padR = 24, padT = 20, padB = 42;
  const maxPop = Math.max(popBenchmark * 2, 15, ...items.map(i => i.popPct)) * 1.15;
  const maxCm = Math.max(cmBenchmark * 2, 15000, ...items.map(i => i.cm)) * 1.15;

  const x = v => padL + (v / maxPop) * (w - padL - padR);
  const y = v => h - padB - (v / maxCm) * (h - padT - padB);
  const bx = x(popBenchmark), by = y(cmBenchmark);

  const colorMap = { star: '#16a34a', plowhorse: '#d97706', puzzle: '#0284c7', dog: '#dc2626' };

  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;">
    <!-- Quadrant Backgrounds -->
    <rect x="${bx}" y="${padT}" width="${w - padR - bx}" height="${by - padT}" fill="#f0fdf4"/>
    <rect x="${padL}" y="${padT}" width="${bx - padL}" height="${by - padT}" fill="#f0f9ff"/>
    <rect x="${bx}" y="${by}" width="${w - padR - bx}" height="${h - padB - by}" fill="#fffbeb"/>
    <rect x="${padL}" y="${by}" width="${bx - padL}" height="${h - padB - by}" fill="#fef2f2"/>

    <!-- Axis & Benchmark Lines -->
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="${bx}" y1="${padT}" x2="${bx}" y2="${h - padB}" stroke="#475569" stroke-dasharray="4,4"/>
    <line x1="${padL}" y1="${by}" x2="${w - padR}" y2="${by}" stroke="#475569" stroke-dasharray="4,4"/>

    <!-- Quadrant Labels -->
    <text x="${padL + 8}" y="${padT + 14}" font-size="10.5" font-weight="700" fill="#0369a1">PUZZLE (Untung Tinggi)</text>
    <text x="${w - padR - 8}" y="${padT + 14}" font-size="10.5" font-weight="700" fill="#15803d" text-anchor="end">STAR (Andalan)</text>
    <text x="${padL + 8}" y="${h - padB - 8}" font-size="10.5" font-weight="700" fill="#b91c1c">DOG (Evaluasi)</text>
    <text x="${w - padR - 8}" y="${h - padB - 8}" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="end">PLOWHORSE (Laris Tipis)</text>

    <!-- Data Dots (with smart label collision avoidance) -->
    ${(() => {
      const placed = [];
      const sorted = items.map(i => ({
        item: i,
        cx: x(i.popPct),
        cy: y(i.cm)
      })).sort((a, b) => a.cx - b.cx || a.cy - b.cy);

      return sorted.map(pt => {
        const { item: i, cx, cy } = pt;
        const label = i.name.split(' ').slice(0, 2).join(' ');
        const nearLeft = cx < padL + 58;
        const nearRight = cx > w - padR - 58;
        const anchor = nearLeft ? 'start' : nearRight ? 'end' : 'middle';
        const tx = nearLeft ? cx + 10 : nearRight ? cx - 10 : cx;
        let ty = cy - 10;
        for (const p of placed) {
          if (Math.abs(p.tx - tx) < 88 && Math.abs(p.ty - ty) < 12) {
            ty = p.ty > cy ? cy - 12 : cy + 16;
          }
        }
        ty = Math.max(padT + 22, Math.min(h - padB - 4, ty));
        placed.push({ tx, ty });
        return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="7" fill="${colorMap[i.quadrant]}" stroke="#fff" stroke-width="2">
          <title>${esc(i.name)} | Terjual: ${i.qty} (${i.popPct.toFixed(1)}%) | Margin: ${fmtRp(i.cm)} | COGS: ${i.cogsPct.toFixed(1)}%</title>
        </circle>
        <text x="${tx}" y="${ty}" font-size="9.5" font-weight="700" fill="#1e293b" text-anchor="${anchor}">${esc(label)}</text>
      </g>`;
      }).join('');
    })()}

    <!-- Axis Titles -->
    <text x="${(padL + w - padR) / 2}" y="${h - 10}" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">Popularitas Penjualan (%)</text>
    <text x="16" y="${(padT + h - padB) / 2}" font-size="11" font-weight="700" fill="#475569" text-anchor="middle" transform="rotate(-90 16 ${(padT + h - padB) / 2})">Margin Kontribusi (Rp)</text>
  </svg>`;
}

function renderMenuEngineeringView() {
  const data = computeMenuEngineering();
  const cogs = data.avgCogsPct;
  const healthLabel = cogs <= 35 ? 'Sehat & Ideal' : cogs <= 45 ? 'Waspada' : 'Tinggi (Perlu Evaluasi)';
  const healthColor = cogs <= 35 ? '#16a34a' : cogs <= 45 ? '#d97706' : '#dc2626';
  const countQ = q => data.items.filter(i => i.quadrant === q).length;

  return `
    <div class="card-header" style="margin-bottom:14px;">
      <div class="pill-bar">
        <button class="pill ${ui.reportPeriod === 'today' ? 'active' : ''}" onclick="ui.reportPeriod='today';renderStaffShell()">Hari Ini</button>
        <button class="pill ${ui.reportPeriod === 'month' ? 'active' : ''}" onclick="ui.reportPeriod='month';renderStaffShell()">Bulan Ini</button>
        <button class="pill ${ui.reportPeriod === 'all' ? 'active' : ''}" onclick="ui.reportPeriod='all';renderStaffShell()">Semua Periode</button>
      </div>
      <span class="badge ${cogs <= 35 ? 'badge-success' : cogs <= 45 ? 'badge-warning' : 'badge-danger'}">COGS Bisnis: ${cogs.toFixed(1)}% (${healthLabel})</span>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h3 class="card-title">Skor Kesehatan COGS (Food &amp; Beverage Cost %)</h3>
          <p class="muted" style="font-size:12.5px;">Standar sehat coffee shop: <strong>25% – 35%</strong>. Semakin rendah COGS%, semakin besar ruang laba bersih.</p>
        </div>
        <div style="font-size:28px;font-weight:800;color:${healthColor};">${cogs.toFixed(1)}%</div>
      </div>
      <div class="health-bar-track">
        <div class="health-bar-fill" style="width:${Math.min(100, cogs * 1.4)}%;background:${healthColor};"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:11.5px;" class="muted">
        <span>0%</span><span>Ideal ≤ 35%</span><span>Waspada 36–45%</span><span>Tinggi &gt; 45%</span>
      </div>
    </div>

    <div class="me-legend-grid">
      <div class="kpi-card"><div class="kpi-label">⭐ Star (Andalan)</div><div class="kpi-value text-success">${countQ('star')}</div><div class="kpi-trend muted">Laris &amp; margin tinggi</div></div>
      <div class="kpi-card"><div class="kpi-label">🐴 Plowhorse</div><div class="kpi-value text-warning">${countQ('plowhorse')}</div><div class="kpi-trend muted">Laris, margin tipis</div></div>
      <div class="kpi-card"><div class="kpi-label">🧩 Puzzle</div><div class="kpi-value text-teal">${countQ('puzzle')}</div><div class="kpi-trend muted">Margin tinggi, kurang laku</div></div>
      <div class="kpi-card"><div class="kpi-label">🐶 Dog (Evaluasi)</div><div class="kpi-value text-danger">${countQ('dog')}</div><div class="kpi-trend muted">Kurang laku &amp; tipis</div></div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <div class="card-header">
        <h3 class="card-title">Matriks Menu Engineering (Kasavana &amp; Smith)</h3>
        <span class="muted" style="font-size:12px;">Benchmark Pop: ${data.popBenchmark.toFixed(1)}% • Margin: ${fmtRp(data.cmBenchmark)}</span>
      </div>
      ${buildMenuMatrixSvg(data)}
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Tabel Analisis COGS &amp; Rekomendasi per Menu</h3>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Menu</th>
              <th>Terjual</th>
              <th>HPP</th>
              <th>Harga</th>
              <th>COGS %</th>
              <th>Margin/Unit</th>
              <th>Kategori Matriks</th>
              <th>Rekomendasi Strategi</th>
            </tr>
          </thead>
          <tbody>
            ${data.items.slice().sort((a, b) => b.totalProfit - a.totalProfit).map(i => `
              <tr>
                <td><div class="fw-700">${esc(i.name)}</div><div class="muted" style="font-size:11px;">${esc(i.category)} • Omzet ${fmtRp(i.revenue)}</div></td>
                <td class="fw-700">${i.qty} <span class="muted" style="font-size:11px;">(${i.popPct.toFixed(1)}%)</span></td>
                <td>${fmtRp(i.hpp)}</td>
                <td>${fmtRp(i.price)}</td>
                <td class="fw-700 ${i.cogsPct <= 35 ? 'text-success' : i.cogsPct <= 45 ? 'text-warning' : 'text-danger'}">${i.cogsPct.toFixed(1)}%</td>
                <td class="fw-700 text-teal">${fmtRp(i.cm)}</td>
                <td><span class="me-badge me-${i.quadrant}">${i.qLabel}</span></td>
                <td style="font-size:12px;max-width:220px;">${esc(i.advice)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
