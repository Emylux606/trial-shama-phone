// ===== LUXURY BBY — SHARED APP LOGIC =====

// ===== PRODUCT DATA =====
const PRODUCTS = [
  { id:1, name:"Fast Charge Cable (Type-C)", cat:"Cables", price:1500, emoji:"🔌", stock:"in", qty:45 },
  { id:2, name:"iPhone Lightning Cable", cat:"Cables", price:1800, emoji:"⚡", stock:"in", qty:30 },
  { id:3, name:"20W Wall Charger", cat:"Chargers", price:3500, emoji:"🔋", stock:"in", qty:22 },
  { id:4, name:"Wireless Charger Pad", cat:"Chargers", price:5500, emoji:"📡", stock:"in", qty:10 },
  { id:5, name:"Tempered Glass Screen Guard", cat:"Screen Guards", price:800, emoji:"🛡️", stock:"in", qty:80 },
  { id:6, name:"Privacy Screen Guard", cat:"Screen Guards", price:1200, emoji:"🔒", stock:"low", qty:5 },
  { id:7, name:"Bluetooth Earphones", cat:"Earphones", price:4500, emoji:"🎧", stock:"in", qty:18 },
  { id:8, name:"Wired Headset (3.5mm)", cat:"Headsets", price:2200, emoji:"🎵", stock:"in", qty:25 },
  { id:9, name:"TWS Wireless Earbuds", cat:"Earphones", price:8500, emoji:"🎶", stock:"low", qty:4 },
  { id:10, name:"10000mAh Power Bank", cat:"Power Banks", price:9500, emoji:"🔋", stock:"in", qty:14 },
  { id:11, name:"20000mAh Power Bank", cat:"Power Banks", price:14500, emoji:"⚡", stock:"in", qty:8 },
  { id:12, name:"Slim Phone Case (iPhone)", cat:"Cases", price:2000, emoji:"📱", stock:"in", qty:35 },
  { id:13, name:"Rugged Shockproof Case", cat:"Cases", price:3200, emoji:"🛡️", stock:"in", qty:20 },
  { id:14, name:"Leather Wallet Pouch", cat:"Pouches", price:2800, emoji:"👜", stock:"low", qty:6 },
  { id:15, name:"MicroSD 64GB Card", cat:"Memory Cards", price:4500, emoji:"💾", stock:"in", qty:22 },
  { id:16, name:"MicroSD 128GB Card", cat:"Memory Cards", price:7000, emoji:"💾", stock:"in", qty:15 },
  { id:17, name:"Screen Cleaning Kit", cat:"Cleaning", price:1200, emoji:"🧹", stock:"in", qty:40 },
  { id:18, name:"OTG Adapter", cat:"Cables", price:900, emoji:"🔗", stock:"in", qty:32 },
  { id:19, name:"Phone Ring Holder Stand", cat:"Accessories", price:1000, emoji:"💍", stock:"in", qty:50 },
  { id:20, name:"Car Phone Mount", cat:"Accessories", price:2500, emoji:"🚗", stock:"out", qty:0 },
];

// ===== REPAIR JOBS (for tracking demo) =====
const REPAIRS = [
  { id:"LB-2047", device:"iPhone 13 Pro", issue:"Screen Replacement", customer:"Chidi A.", received:"Jan 10", steps:[1,1,1,0], eta:"Tomorrow, 3pm", tech:"Emmanuel" },
  { id:"LB-2048", device:"Samsung Galaxy A54", issue:"Battery Replacement", customer:"Amaka O.", received:"Jan 11", steps:[1,1,0,0], eta:"Today, 5pm", tech:"Tunde" },
  { id:"LB-2049", device:"Tecno Camon 20", issue:"Software Troubleshooting", customer:"Bola K.", received:"Jan 12", steps:[1,0,0,0], eta:"Jan 14, 2pm", tech:"Emmanuel" },
  { id:"LB-2050", device:"iPhone 12 Mini", issue:"Charging Port Fix", customer:"Sade M.", received:"Jan 9", steps:[1,1,1,1], eta:"Ready now!", tech:"Tunde" },
  { id:"LB-2051", device:"Infinix Hot 30", issue:"Screen Replacement", customer:"Emeka N.", received:"Jan 13", steps:[1,0,0,0], eta:"Jan 15, 12pm", tech:"Emmanuel" },
];

const STEP_LABELS = ["Received","Diagnosed","In Repair","Ready for Pickup"];
const STEP_ICONS = ["📥","🔍","🔧","📦"];

// ===== CART =====
let cart = JSON.parse(localStorage.getItem('lb_cart') || '[]');

function saveCart() { localStorage.setItem('lb_cart', JSON.stringify(cart)); }

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || product.stock === 'out') return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`✅ ${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart(); updateCartUI(); renderCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { saveCart(); updateCartUI(); renderCart(); }
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = total);
  if (total === 0) {
    document.querySelectorAll('.cart-btn').forEach(el => el.style.display = 'none');
  } else {
    document.querySelectorAll('.cart-btn').forEach(el => el.style.display = 'flex');
  }
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty">🛒 Your cart is empty.<br>Start shopping!</div>';
    if (totalEl) totalEl.textContent = '₦0';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-icon">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₦${(item.price * item.qty).toLocaleString()}</div>
        <div class="ci-qty">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
      <button onclick="removeFromCart(${item.id})" style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:1.2rem">×</button>
    </div>
  `).join('');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (totalEl) totalEl.textContent = '₦' + total.toLocaleString();
}

// ===== PRODUCT CARD HTML =====
function productCard(p) {
  const stockClass = p.stock === 'in' ? 'stock-in' : p.stock === 'low' ? 'stock-low' : 'stock-out';
  const stockText = p.stock === 'in' ? '✅ In Stock' : p.stock === 'low' ? `⚠️ Only ${p.qty} left` : '❌ Out of Stock';
  return `
    <div class="product-card">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">₦${p.price.toLocaleString()}</div>
        <div class="product-stock ${stockClass}">${stockText}</div>
        <button class="btn-add" onclick="addToCart(${p.id})" ${p.stock==='out'?'disabled':''}>
          ${p.stock==='out' ? 'Out of Stock' : '🛒 Add to Cart'}
        </button>
      </div>
    </div>
  `;
}

// ===== TOAST =====
function showToast(msg, type='success') {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.className = `toast ${type}`, 3000);
}

// ===== CART DRAWER TOGGLE =====
function openCart() {
  document.getElementById('cartDrawer')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('show');
  renderCart();
}
function closeCart() {
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('show');
}

// ===== NAV SCROLL =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== MOBILE MENU =====
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('burger')?.addEventListener('click', () => {
    document.getElementById('mobileMenu')?.classList.toggle('open');
  });
  updateCartUI();
});

// ===== LOYALTY POINTS (demo with localStorage) =====
function getLoyaltyData() {
  return JSON.parse(localStorage.getItem('lb_loyalty') || JSON.stringify({
    name: "Guest Customer",
    points: 0,
    tier: "Bronze",
    history: []
  }));
}
function saveLoyaltyData(data) { localStorage.setItem('lb_loyalty', JSON.stringify(data)); }
function addLoyaltyPoints(amount, reason) {
  const data = getLoyaltyData();
  const earned = Math.floor(amount / 100);
  data.points += earned;
  data.history.unshift({ date: new Date().toLocaleDateString(), reason, earned });
  if (data.points >= 5000) data.tier = "Gold";
  else if (data.points >= 2000) data.tier = "Silver";
  else data.tier = "Bronze";
  saveLoyaltyData(data);
  return earned;
}
