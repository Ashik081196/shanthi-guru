const PRODUCTS = {
  soya: { id: 'soya', name: 'Soya Chunks', pack: 'Pantry staple · Pack details on request', thumb: 'soya' },
  spicy: { id: 'spicy', name: 'Spicy Imli', pack: '40-piece box', thumb: 'spicy' },
  masala: { id: 'masala', name: 'Masala Imli', pack: '40-piece box', thumb: 'masala' }
};
const cart = new Map();
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const cartDrawer = $('#cartDrawer');
const backdrop = $('#drawerBackdrop');
const cartItems = $('#cartItems');
const sendBasket = $('#sendBasket');
let toastTimer;

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1900);
}
function openCart() {
  cartDrawer.classList.add('open'); backdrop.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartDrawer.classList.remove('open'); backdrop.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
}
function addProduct(id) {
  if (!PRODUCTS[id]) return;
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart(); showToast(`${PRODUCTS[id].name} added to your enquiry basket`);
}
function changeQty(id, amount) {
  const next = (cart.get(id) || 0) + amount;
  if (next <= 0) cart.delete(id); else cart.set(id, next);
  renderCart();
}
function renderCart() {
  const count = [...cart.values()].reduce((sum, value) => sum + value, 0);
  $('#cartCount').textContent = count;
  $('#drawerCount').textContent = `(${count})`;
  sendBasket.disabled = count === 0;
  if (!count) {
    cartItems.innerHTML = `<div class="empty-cart"><span>＋</span><h4>Your basket is waiting.</h4><p>Add a few products and send them to our team as one enquiry.</p><button class="text-link dark-link" id="continueShopping">Continue browsing →</button></div>`;
    $('#continueShopping')?.addEventListener('click', closeCart);
    return;
  }
  cartItems.innerHTML = [...cart.entries()].map(([id, qty]) => {
    const product = PRODUCTS[id];
    return `<div class="cart-line"><div class="cart-thumb ${product.thumb}">${id === 'soya' ? 'SOYA' : 'IMLI'}</div><div><h4>${product.name}</h4><small>${product.pack}</small><div class="qty-control"><button type="button" data-qty="${id}" data-change="-1" aria-label="Decrease ${product.name} quantity">−</button><span>${qty}</span><button type="button" data-qty="${id}" data-change="1" aria-label="Increase ${product.name} quantity">+</button></div></div><button class="remove-item" type="button" data-remove="${id}" aria-label="Remove ${product.name}">×</button></div>`;
  }).join('');
}

$('#cartOpen').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCart(); });
$$('[data-add]').forEach(button => button.addEventListener('click', () => { addProduct(button.dataset.add); openCart(); }));
cartItems.addEventListener('click', event => {
  const qtyButton = event.target.closest('[data-qty]');
  const removeButton = event.target.closest('[data-remove]');
  if (qtyButton) changeQty(qtyButton.dataset.qty, Number(qtyButton.dataset.change));
  if (removeButton) { cart.delete(removeButton.dataset.remove); renderCart(); }
});
sendBasket.addEventListener('click', () => {
  if (!cart.size) return;
  const lines = [...cart.entries()].map(([id, qty]) => `- ${PRODUCTS[id].name} | Quantity: ${qty} | ${PRODUCTS[id].pack}`).join('\n');
  const subject = encodeURIComponent('Product and trade enquiry - Shanti Guru Foods');
  const body = encodeURIComponent(`Hello Shanti Guru Industries team,\n\nI would like to enquire about the following products:\n${lines}\n\nPlease share current availability, pricing, product specifications and delivery details.\n\nName:\nBusiness / location:\nPhone:\n\nThank you.`);
  window.location.href = `mailto:rclretail@gmail.com?subject=${subject}&body=${body}`;
});

$$('.filter-btn').forEach(button => button.addEventListener('click', () => {
  $$('.filter-btn').forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  $$('.product-card').forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter));
}));

$('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(`${data.get('topic')} - Website enquiry`);
  const body = encodeURIComponent(`Topic: ${data.get('topic')}\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\nMessage:\n${data.get('message')}`);
  window.location.href = `mailto:rclretail@gmail.com?subject=${subject}&body=${body}`;
});

const menuToggle = $('#menuToggle');
menuToggle.addEventListener('click', () => {
  const nav = $('#mainNav');
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
$$('#mainNav a').forEach(link => link.addEventListener('click', () => {
  $('#mainNav').classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
}));
$('#year').textContent = new Date().getFullYear();
renderCart();
