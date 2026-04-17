/* ============================================================
   CANTEEN MANAGEMENT SYSTEM — Admin Dashboard JS
   Version: 2.0
   Author: SmartCanteen
============================================================ */

'use strict';

/* ============================================================
   DATA
============================================================ */
const FOODS = [
  { id: 1,  name: 'Dal Makhani',          cat: 'Indian',    price: 120, emoji: '🍛', rating: 4.9, orders: 320, inStock: true  },
  { id: 2,  name: 'Paneer Butter Masala', cat: 'Indian',    price: 140, emoji: '🧆', rating: 4.8, orders: 290, inStock: true  },
  { id: 3,  name: 'Aloo Paratha',         cat: 'Indian',    price: 60,  emoji: '🫓', rating: 4.7, orders: 250, inStock: true  },
  { id: 4,  name: 'Chole Bhature',        cat: 'Indian',    price: 80,  emoji: '🥘', rating: 4.6, orders: 210, inStock: false },
  { id: 5,  name: 'Biryani',              cat: 'Indian',    price: 160, emoji: '🍲', rating: 4.9, orders: 380, inStock: true  },
  { id: 6,  name: 'Hakka Noodles',        cat: 'Chinese',   price: 90,  emoji: '🍜', rating: 4.6, orders: 200, inStock: true  },
  { id: 7,  name: 'Veg Fried Rice',       cat: 'Chinese',   price: 80,  emoji: '🍚', rating: 4.5, orders: 180, inStock: false },
  { id: 8,  name: 'Chilli Paneer',        cat: 'Chinese',   price: 130, emoji: '🌶', rating: 4.7, orders: 230, inStock: true  },
  { id: 9,  name: 'Manchurian',           cat: 'Chinese',   price: 100, emoji: '🥡', rating: 4.4, orders: 160, inStock: false },
  { id: 10, name: 'Burger',              cat: 'Fast Food', price: 60,  emoji: '🍔', rating: 4.7, orders: 350, inStock: true  },
  { id: 11, name: 'Pizza Slice',         cat: 'Fast Food', price: 80,  emoji: '🍕', rating: 4.6, orders: 280, inStock: true  },
  { id: 12, name: 'Sandwich',            cat: 'Fast Food', price: 50,  emoji: '🥪', rating: 4.3, orders: 140, inStock: false },
  { id: 13, name: 'French Fries',        cat: 'Fast Food', price: 40,  emoji: '🍟', rating: 4.5, orders: 300, inStock: true  },
  { id: 14, name: 'Masala Chai',         cat: 'Beverages', price: 20,  emoji: '☕', rating: 4.8, orders: 400, inStock: true  },
  { id: 15, name: 'Cold Coffee',         cat: 'Beverages', price: 60,  emoji: '🥤', rating: 4.6, orders: 220, inStock: true  },
  { id: 16, name: 'Fresh Lime Soda',     cat: 'Beverages', price: 30,  emoji: '🍋', rating: 4.5, orders: 190, inStock: false },
  { id: 17, name: 'Lassi',              cat: 'Beverages', price: 40,  emoji: '🥛', rating: 4.7, orders: 240, inStock: true  },
  { id: 18, name: 'Samosa',             cat: 'Snacks',    price: 15,  emoji: '🔺', rating: 4.8, orders: 500, inStock: true  },
  { id: 19, name: 'Pakora',             cat: 'Snacks',    price: 20,  emoji: '🫔', rating: 4.6, orders: 300, inStock: true  },
  { id: 20, name: 'Dal Rice Combo',     cat: 'Dinner',    price: 90,  emoji: '🍱', rating: 4.5, orders: 170, inStock: true  },
];

// Pre-booking list (pre-filled with dummy data)
let preBookings = [
  { id: 'pb1', customer: 'Neeraj Sharma',   item: 'Paneer Butter Masala', qty: 2, time: '8:00 PM', status: 'pending',   emoji: '🧆' },
  { id: 'pb2', customer: 'Rahul Verma',     item: 'Biryani',              qty: 1, time: '1:00 PM', status: 'confirmed', emoji: '🍲' },
  { id: 'pb3', customer: 'Priya Gupta',     item: 'Chole Bhature',        qty: 3, time: '12:00 PM', status: 'pending',  emoji: '🥘' },
  { id: 'pb4', customer: 'Arjun Singh',     item: 'Veg Fried Rice',       qty: 2, time: '7:00 PM', status: 'pending',   emoji: '🍚' },
  { id: 'pb5', customer: 'Sneha Patel',     item: 'Manchurian',           qty: 1, time: '6:00 PM', status: 'confirmed', emoji: '🥡' },
];

let currentCat = 'All';
let prebookTargetId = null;

/* ============================================================
   INIT
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderFoodSlider(FOODS);
  renderAvailableNow();
  renderPrebook();
  renderAdminTable();
  renderDemandPanels();
  animateWasteCounter();
  updateHeroStats();
  initNavHighlight();
});

/* ============================================================
   HERO STATS
============================================================ */
function updateHeroStats() {
  const inStock = FOODS.filter(f => f.inStock).length;
  const outStock = FOODS.filter(f => !f.inStock).length;
  animateCount('statInStock', inStock);
  animateCount('statOutStock', outStock);
  animateCount('statPrebooks', preBookings.length);
  document.getElementById('ordersCountBadge').textContent = preBookings.length + ' Orders';
}

function animateCount(elId, target) {
  const el = document.getElementById(elId);
  if (!el) return;
  let cur = 0;
  const step = Math.max(1, Math.ceil(target / 30));
  const timer = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = cur;
    if (cur >= target) clearInterval(timer);
  }, 30);
}

/* ============================================================
   FOOD SLIDER
============================================================ */
function renderFoodSlider(foods) {
  const slider = document.getElementById('foodSlider');
  if (!foods.length) {
    slider.innerHTML = '<p style="color:var(--muted);padding:20px;font-size:14px">No items found.</p>';
    return;
  }
  slider.innerHTML = foods.map(f => `
    <div class="food-card" id="fc-${f.id}">
      <div class="food-card-img" style="background:${catBg(f.cat)}">
        <div class="stock-badge ${f.inStock ? 'badge-in' : 'badge-out'}">
          ${f.inStock ? '● In Stock' : '● Out of Stock'}
        </div>
        <span>${f.emoji}</span>
      </div>
      <div class="food-card-body">
        <div class="food-card-cat">${f.cat}</div>
        <div class="food-card-name">${f.name}</div>
        <div class="food-card-row">
          <div class="food-card-price">₹${f.price}</div>
          <div class="food-card-rating">⭐ ${f.rating}</div>
        </div>
        <button class="stock-toggle-btn ${f.inStock ? 'toggle-in' : 'toggle-out'}"
                onclick="toggleStock(${f.id})">
          ${f.inStock ? '🔴 Mark Out of Stock' : '🟢 Mark In Stock'}
        </button>
      </div>
    </div>
  `).join('');
}

function catBg(cat) {
  const map = {
    'Indian':    'linear-gradient(135deg,#3d2000,#6b3a0f)',
    'Chinese':   'linear-gradient(135deg,#002a3d,#0d3a4a)',
    'Fast Food': 'linear-gradient(135deg,#2d1800,#4a2d00)',
    'Beverages': 'linear-gradient(135deg,#003020,#004a30)',
    'Snacks':    'linear-gradient(135deg,#2a2000,#3d3000)',
    'Dinner':    'linear-gradient(135deg,#1a0030,#2d004a)',
  };
  return map[cat] || 'linear-gradient(135deg,#1a1a1a,#2a2a2a)';
}

function setCat(cat, btn) {
  currentCat = cat;
  document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyMenuFilters();
}

function applyMenuFilters() {
  const q = document.getElementById('menuSearch').value.toLowerCase().trim();
  let filtered = FOODS;
  if (currentCat !== 'All') filtered = filtered.filter(f => f.cat === currentCat);
  if (q) filtered = filtered.filter(f => f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q));
  renderFoodSlider(filtered);
}

/* ============================================================
   STOCK TOGGLE
============================================================ */
function toggleStock(id) {
  const food = FOODS.find(f => f.id === id);
  if (!food) return;
  food.inStock = !food.inStock;
  applyMenuFilters();
  renderAvailableNow();
  renderPrebook();
  updateHeroStats();
  showToast(
    food.inStock ? 'success' : 'error',
    food.inStock
      ? `✅ ${food.name} marked In Stock`
      : `🔴 ${food.name} marked Out of Stock`
  );
}

/* ============================================================
   AVAILABLE NOW
============================================================ */
function renderAvailableNow() {
  const grid = document.getElementById('availableGrid');
  const inStock = FOODS.filter(f => f.inStock);
  if (!inStock.length) {
    grid.innerHTML = '<div class="empty-state">No items currently in stock.</div>';
    return;
  }
  grid.innerHTML = inStock.map(f => `
    <div class="avail-card" id="av-${f.id}">
      <div class="avail-emoji">${f.emoji}</div>
      <div class="avail-name">${f.name}</div>
      <div class="avail-price">₹${f.price}</div>
      <div class="avail-dot-row">
        <span class="avail-green-dot"></span>
        <span class="avail-status">Live</span>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   PRE-BOOKING GRID
============================================================ */
function renderPrebook() {
  const grid = document.getElementById('prebookGrid');
  const outItems = FOODS.filter(f => !f.inStock);
  if (!outItems.length) {
    grid.innerHTML = '<div class="empty-state" style="color:var(--muted)">All items are currently in stock! 🎉</div>';
    return;
  }
  grid.innerHTML = outItems.map(f => `
    <div class="prebook-card" id="pb-card-${f.id}">
      <div class="prebook-top">
        <span class="prebook-emoji">${f.emoji}</span>
        <div>
          <div class="prebook-name">${f.name}</div>
          <div class="prebook-cat">${f.cat}</div>
          <div class="prebook-price">₹${f.price}</div>
        </div>
      </div>
      <div class="prebook-out-label">🔴 Out of Stock</div>
      <select class="time-select" id="ts-${f.id}">
        <option>12:00 PM</option>
        <option>1:00 PM</option>
        <option>2:00 PM</option>
        <option>6:00 PM</option>
        <option>7:00 PM</option>
        <option selected>8:00 PM</option>
        <option>9:00 PM</option>
      </select>
      <button class="prebook-btn" onclick="openPrebookModal(${f.id})">
        📅 Pre-Book Now
      </button>
    </div>
  `).join('');
}

/* ============================================================
   PRE-BOOK MODAL
============================================================ */
function openPrebookModal(foodId) {
  const food = FOODS.find(f => f.id === foodId);
  if (!food) return;
  prebookTargetId = foodId;
  document.getElementById('modalEmoji').textContent = food.emoji;
  document.getElementById('modalTitle').textContent = 'Pre-Book ' + food.name;
  // Sync the selected time from card
  const ts = document.getElementById('ts-' + foodId);
  if (ts) document.getElementById('pbTime').value = ts.value;
  document.getElementById('prebookModal').classList.add('open');
}

function closeModal() {
  document.getElementById('prebookModal').classList.remove('open');
  prebookTargetId = null;
}

document.getElementById('prebookModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

function confirmPrebook() {
  const name = document.getElementById('pbName').value.trim();
  const qty  = parseInt(document.getElementById('pbQty').value) || 1;
  const time = document.getElementById('pbTime').value;

  if (!name) { showToast('error', '⚠️ Please enter customer name'); return; }
  if (!prebookTargetId) return;

  const food = FOODS.find(f => f.id === prebookTargetId);
  if (!food) return;

  const booking = {
    id: 'pb' + Date.now(),
    customer: name,
    item: food.name,
    emoji: food.emoji,
    qty,
    time,
    status: 'pending',
  };
  preBookings.push(booking);

  renderAdminTable();
  updateHeroStats();
  closeModal();
  document.getElementById('pbName').value = '';
  document.getElementById('pbQty').value = 1;

  showToast('success', `📅 Pre-booking confirmed for ${name}!`);

  // Scroll to admin panel
  setTimeout(() => {
    document.getElementById('admin-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 600);
}

/* ============================================================
   ADMIN TABLE
============================================================ */
function renderAdminTable() {
  const tbody = document.getElementById('adminTableBody');
  const empty = document.getElementById('tableEmpty');

  if (!preBookings.length) {
    tbody.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  tbody.innerHTML = preBookings.map((b, i) => {
    const statusClass = { pending: 'status-pending', confirmed: 'status-confirmed', done: 'status-done' }[b.status];
    const statusLabel = { pending: '⏳ Pending', confirmed: '✅ Confirmed', done: '🏁 Completed' }[b.status];
    return `
      <tr id="row-${b.id}">
        <td><strong style="color:#888;font-family:var(--mono)">#${String(i+1).padStart(2,'0')}</strong></td>
        <td><strong>${b.customer}</strong></td>
        <td><span style="margin-right:6px">${b.emoji}</span>${b.item}</td>
        <td><span style="font-family:var(--mono);font-weight:700">${b.qty}</span></td>
        <td><span style="background:#2a2a2a;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:700">${b.time}</span></td>
        <td><span class="status-pill ${statusClass}">${statusLabel}</span></td>
        <td>
          <div class="action-btns">
            ${b.status === 'pending' ? `<button class="act-btn act-confirm" onclick="updateBookingStatus('${b.id}','confirmed')">Confirm</button>` : ''}
            ${b.status !== 'done'    ? `<button class="act-btn act-done"    onclick="updateBookingStatus('${b.id}','done')">Complete</button>` : ''}
            <button class="act-btn act-del" onclick="deleteBooking('${b.id}')">✕</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function updateBookingStatus(id, newStatus) {
  const booking = preBookings.find(b => b.id === id);
  if (!booking) return;
  booking.status = newStatus;
  renderAdminTable();
  const msgs = { confirmed: '✅ Order confirmed!', done: '🏁 Order marked complete!' };
  showToast('success', msgs[newStatus] || 'Updated');
}

function deleteBooking(id) {
  preBookings = preBookings.filter(b => b.id !== id);
  renderAdminTable();
  updateHeroStats();
  showToast('info', '🗑️ Booking removed');
}

/* ============================================================
   DEMAND PANELS
============================================================ */
function renderDemandPanels() {
  const sorted = [...FOODS].sort((a, b) => b.orders - a.orders);
  const hot  = sorted.slice(0, 5);
  const cold = sorted.slice(-5).reverse();
  const maxHot = hot[0].orders;

  document.getElementById('hotList').innerHTML = hot.map((f, i) => `
    <div class="demand-item">
      <div class="d-rank ${i===0?'d-rank-1':i===1?'d-rank-2':i===2?'d-rank-3':''}">${i+1}</div>
      <div class="d-emoji">${f.emoji}</div>
      <div class="d-info">
        <div class="d-name">${f.name}</div>
        <div class="d-bar-wrap">
          <div class="d-bar bar-hot" style="width:${Math.round(f.orders/maxHot*100)}%"></div>
        </div>
      </div>
      <div class="d-meta">
        <div class="d-orders">${f.orders}</div>
        <div class="d-price">₹${f.price}</div>
      </div>
    </div>
  `).join('');

  const maxCold = cold[0].orders;
  document.getElementById('coldList').innerHTML = cold.map((f, i) => `
    <div class="demand-item">
      <div class="d-rank">${i+1}</div>
      <div class="d-emoji">${f.emoji}</div>
      <div class="d-info">
        <div class="d-name">${f.name}</div>
        <div class="d-bar-wrap">
          <div class="d-bar bar-cold" style="width:${Math.round(f.orders/maxCold*100)}%"></div>
        </div>
      </div>
      <div class="d-meta">
        <div class="d-orders">${f.orders}</div>
        <div class="d-price">₹${f.price}</div>
      </div>
    </div>
  `).join('');
}

/* ============================================================
   WASTE COUNTER ANIMATION
============================================================ */
function animateWasteCounter() {
  const target = 1200;
  const el  = document.getElementById('wasteCounter');
  const bar = document.getElementById('wasteBar');

  const obs = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    let start = null;
    function step(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / 2000, 1);
      el.textContent  = Math.round(progress * target).toLocaleString('en-IN');
      bar.style.width = (progress * 72) + '%';
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, { threshold: 0.3 });

  obs.observe(el);
}

/* ============================================================
   TOAST NOTIFICATIONS
============================================================ */
function showToast(type, msg) {
  const container = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), 2700);
}

/* ============================================================
   NAV SCROLL HIGHLIGHT
============================================================ */
function initNavHighlight() {
  const sections = ['hero','menu-section','available-now','prebook','admin-panel','demand-section'];
  const links = document.querySelectorAll('.nav-link');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
}

/* ============================================================
   MOBILE NAV
============================================================ */
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
}

/* ============================================================
   SMOOTH SCROLL HELPER
============================================================ */
function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
