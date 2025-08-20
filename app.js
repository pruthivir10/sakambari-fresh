// Data
const categoriesData = [
  { id: 'fruitbox', name: 'Fruit box', img: 'https://images.unsplash.com/photo-1604908554007-54751ab5c2fc?w=300&q=60&auto=format&fit=crop' },
  { id: 'fruits', name: 'Fruits', img: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=300&q=60&auto=format&fit=crop' },
  { id: 'juices', name: 'Healthy juices', img: 'https://images.unsplash.com/photo-1550426735-c86f0e12f086?w=300&q=60&auto=format&fit=crop' },
  { id: 'subscription', name: 'Subscription', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300&q=60&auto=format&fit=crop' },
  { id: 'vegetables', name: 'Vegetables', img: 'https://images.unsplash.com/photo-1542834369-f10ebf06d3cb?w=300&q=60&auto=format&fit=crop' },
];

const products = [
  {
    id: 'p1', title: 'Basic fruit box', img: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&q=70&auto=format&fit=crop',
    price: 79, weights: ['450 Grams','900 Grams','1.5 Kg'],
    tags: ['best','all','fruitbox']
  },
  {
    id: 'p2', title: 'Cancer care box', img: 'https://images.unsplash.com/photo-1543357480-c60d40007a5b?w=800&q=70&auto=format&fit=crop',
    price: 199, weights: ['450 Grams','900 Grams'],
    tags: ['featured','all','fruitbox']
  },
  {
    id: 'p3', title: 'Detox green juice', img: 'https://images.unsplash.com/photo-1542444459-db63c9f063f6?w=800&q=70&auto=format&fit=crop',
    price: 89, weights: ['250 ml','500 ml','1 L'],
    tags: ['best','deal','all','juices']
  },
  {
    id: 'p4', title: 'Carrot juice', img: 'https://images.unsplash.com/photo-1542444459-6a93f2c3666e?w=800&q=70&auto=format&fit=crop',
    price: 59, weights: ['250 ml','500 ml'],
    tags: ['all','juices']
  },
  {
    id: 'p5', title: 'Bananas (Robusta)', img: 'https://images.unsplash.com/photo-1571772805064-207c8435df79?w=800&q=70&auto=format&fit=crop',
    price: 49, weights: ['500 Grams','1 Kg','2 Kg'],
    tags: ['featured','all','fruits']
  },
  {
    id: 'p6', title: 'Tomatoes - Hybrid', img: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&q=70&auto=format&fit=crop',
    price: 39, weights: ['500 Grams','1 Kg'],
    tags: ['deal','all','vegetables']
  },
];

const ordersSeed = [
  { id: 'O-1008', amount: 329, payment: 'Paid', delivery: 'Delivered', orderDate: '2025-08-14', deliveryDate: '2025-08-15', slot: '7AM-9AM' },
  { id: 'O-1009', amount: 149, payment: 'Pending', delivery: 'Out for delivery', orderDate: '2025-08-18', deliveryDate: '2025-08-20', slot: '9AM-11AM' },
  { id: 'O-1010', amount: 529, payment: 'Failed', delivery: 'Not dispatched', orderDate: '2025-08-12', deliveryDate: '2025-08-13', slot: '6PM-8PM' },
];

// Elements
const catsEl = document.getElementById('categories');
const gridEl = document.getElementById('productGrid');
const tabsEl = document.getElementById('tabs');
const cartFab = document.getElementById('cartFab');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart = document.getElementById('closeCart');
const backdrop = document.getElementById('backdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartCount');
const ordersEl = document.getElementById('orders');
const orderSortEl = document.getElementById('orderSort');
const chatOpen = document.getElementById('chatOpen');
const chatModal = document.getElementById('chatModal');
const closeChat = document.getElementById('closeChat');

// Helpers
const money = v => v.toFixed(2);

// Render Categories
function renderCategories() {
  catsEl.innerHTML = '';
  categoriesData.forEach(c => {
    const div = document.createElement('button');
    div.className = 'cat';
    div.innerHTML = `<img src="${c.img}" alt="${c.name}"><span>${c.name}</span>`;
    div.addEventListener('click', () => {
      // filter grid by category
      const tab = c.id; // use category id as filter
      renderGrid(p => p.tags.includes(tab));
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    });
    catsEl.appendChild(div);
  });
}

// Render Tabs
function initTabs() {
  tabsEl.addEventListener('click', (e) => {
    const b = e.target.closest('.tab');
    if (!b) return;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    b.classList.add('active');
    const t = b.dataset.tab;
    if (t === 'all') return renderGrid();
    renderGrid(p => p.tags.includes(t));
  });
}

// Product Card
function productCard(p) {
  const weights = p.weights.map(w => `<option value="${w}">${w}</option>`).join('');
  return `
    <div class="card">
      <img class="thumb" src="${p.img}" alt="${p.title}">
      <div class="body">
        <div style="display:flex;justify-content:space-between;align-items:start;gap:8px">
          <div>
            <div style="font-weight:700">${p.title}</div>
            <div class="price"><span>₹</span><span class="current">${p.price}</span></div>
          </div>
          <div class="badge ${p.tags.includes('deal') ? 'pending' : p.tags.includes('best') ? 'success' : ''}">
            ${p.tags.includes('deal') ? 'Deal' : p.tags.includes('best') ? 'Best' : 'New'}
          </div>
        </div>
        <div class="weight-row">
          <select class="weight">
            ${weights}
          </select>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div class="qty">
            <button data-act="dec" aria-label="Decrease">-</button>
            <span class="q">1</span>
            <button data-act="inc" aria-label="Increase">+</button>
          </div>
          <button class="add-btn" data-id="${p.id}">Add</button>
        </div>
      </div>
    </div>`;
}

// Render Grid
function renderGrid(filterFn) {
  const list = filterFn ? products.filter(filterFn) : products;
  gridEl.innerHTML = list.map(productCard).join('');
}

// Cart state
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
function saveCart(){ localStorage.setItem('cart', JSON.stringify(cart)); }
function cartCount(){ return cart.reduce((a,i)=>a+i.qty,0); }
function cartTotal(){ return cart.reduce((a,i)=>a+i.qty*i.price,0); }
function updateCartBadge(){ cartCountEl.textContent = cartCount(); }

function openCart(){ cartDrawer.classList.add('open'); backdrop.classList.add('show'); cartDrawer.setAttribute('aria-hidden','false'); renderCart(); }
function closeCartFn(){ cartDrawer.classList.remove('open'); backdrop.classList.remove('show'); cartDrawer.setAttribute('aria-hidden','true'); }

function renderCart(){
  if(cart.length===0){
    cartItemsEl.innerHTML = `<p>Your cart is empty.</p>`;
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}">
        <div>
          <div class="title">${item.title}</div>
          <div class="sub">${item.weight}</div>
          <div class="sub">₹${money(item.price)} each</div>
        </div>
        <div style="display:grid;gap:6px;justify-items:end">
          <div class="qty">
            <button data-act="dec" data-id="${item.id}">-</button>
            <span>${item.qty}</span>
            <button data-act="inc" data-id="${item.id}">+</button>
          </div>
          <button class="secondary" data-act="remove" data-id="${item.id}">Remove</button>
        </div>
      </div>`).join('');
  }
  cartTotalEl.textContent = money(cartTotal());
  updateCartBadge();
}

function addToCart(pid, weight, qty=1){
  const p = products.find(x=>x.id===pid);
  if(!p) return;
  const key = pid + '|' + weight;
  const existing = cart.find(x=>x.key===key);
  if(existing){ existing.qty += qty; }
  else{ cart.push({ key, id: pid, title: p.title, img: p.img, weight, price: p.price, qty }); }
  saveCart(); updateCartBadge();
}

// Orders
let orders = ordersSeed.slice();
function renderOrders(){
  ordersEl.innerHTML = orders.map(o => `
    <div class="order">
      <div>
        <div style="display:flex;gap:8px;align-items:center">
          <strong>#${o.id}</strong>
          <span class="meta">Ordered: ${o.orderDate}</span>
        </div>
        <div class="meta">Delivery: ${o.deliveryDate} • Slot: ${o.slot}</div>
        <div class="meta">Amount: ₹${money(o.amount)}</div>
      </div>
      <div style="display:grid;gap:6px;justify-items:end">
        <span class="badge ${o.payment==='Paid'?'success':o.payment==='Pending'?'pending':'failed'}">Payment: ${o.payment}</span>
        <span class="badge ${/delivered/i.test(o.delivery)?'success':/out/i.test(o.delivery)?'pending':'failed'}">${o.delivery}</span>
      </div>
    </div>`).join('');
}
function sortOrders(mode){
  const byDate = (k,dir) => (a,b)=> dir*(new Date(a[k]) - new Date(b[k]));
  const byNum = (k,dir) => (a,b)=> dir*(a[k]-b[k]);
  switch(mode){
    case 'amount_desc': orders.sort(byNum('amount',-1)); break;
    case 'amount_asc': orders.sort(byNum('amount',1)); break;
    case 'order_date_desc': orders.sort(byDate('orderDate',-1)); break;
    case 'order_date_asc': orders.sort(byDate('orderDate',1)); break;
    case 'delivery_date_asc': orders.sort(byDate('deliveryDate',1)); break;
    case 'delivery_date_desc': orders.sort(byDate('deliveryDate',-1)); break;
    case 'slot_asc': orders.sort((a,b)=> a.slot.localeCompare(b.slot)); break;
    case 'slot_desc': orders.sort((a,b)=> b.slot.localeCompare(a.slot)); break;
  }
  renderOrders();
}

// Event wiring
function wireGridEvents(){
  gridEl.addEventListener('click', (e)=>{
    const addBtn = e.target.closest('.add-btn');
    const qtyBtn = e.target.closest('.qty button');
    const card = e.target.closest('.card');
    if(qtyBtn && card){
      const qEl = card.querySelector('.q');
      const act = qtyBtn.dataset.act;
      let q = parseInt(qEl.textContent,10);
      q = act==='inc' ? q+1 : Math.max(1, q-1);
      qEl.textContent = q;
    }
    if(addBtn && card){
      const pid = addBtn.dataset.id;
      const weight = card.querySelector('select.weight').value;
      const q = parseInt(card.querySelector('.q').textContent,10);
      addToCart(pid, weight, q);
    }
  });
}

function wireCartEvents(){
  cartFab.addEventListener('click', openCart);
  closeCart.addEventListener('click', closeCartFn);
  backdrop.addEventListener('click', closeCartFn);
  cartItemsEl.addEventListener('click', (e)=>{
    const id = e.target.getAttribute('data-id');
    const act = e.target.getAttribute('data-act');
    if(!id || !act) return;
    const item = cart.find(x=>x.id===id);
    if(!item) return;
    if(act==='inc') item.qty++;
    if(act==='dec') item.qty = Math.max(1, item.qty-1);
    if(act==='remove') cart = cart.filter(x=>x!==item);
    saveCart(); renderCart();
  });
  document.getElementById('checkoutBtn').addEventListener('click', ()=>{
    alert('Checkout flow not implemented in this demo.');
  });
}

function wireOrders(){
  orderSortEl.addEventListener('change', (e)=> sortOrders(e.target.value));
}

function wireChat(){
  chatOpen.addEventListener('click', ()=>{ chatModal.classList.add('show'); });
  closeChat.addEventListener('click', ()=>{ chatModal.classList.remove('show'); });
}

// Init
(function init(){
  renderCategories();
  initTabs();
  renderGrid(p=>p.tags.includes('best'));
  wireGridEvents();
  updateCartBadge();
  wireCartEvents();
  renderOrders();
  wireOrders();
  wireChat();
})();
