document.addEventListener('click', event => {
  const checkout = event.target.closest('.checkout');
  if (!checkout) return;
  const cart = JSON.parse(localStorage.getItem('sportana-cart') || '[]');
  if (!cart.length) return alert('Кошик порожній. Додайте товари перед оформленням замовлення.');
  const form = document.querySelector('#orderForm');
  if (form) { form.hidden = false; checkout.hidden = true; form.querySelector('#userName')?.focus(); }
});

document.addEventListener('submit', event => {
  const form = event.target.closest('#orderForm');
  if (!form) return;
  event.preventDefault();
  if (!form.reportValidity()) return;
  const orderNumber = `SP-${Date.now().toString().slice(-6)}`;
  localStorage.setItem('sportana-last-order', orderNumber);
  localStorage.removeItem('sportana-cart');
  const modal = document.createElement('div');
  modal.className = 'order-modal';
  modal.innerHTML = `<div class="order-modal__box"><span class="order-modal__icon">✓</span><h2>Замовлення оформлено!</h2><p>Дякуємо за покупку. Номер вашого замовлення: <b>${orderNumber}</b></p><a class="button" href="index.html">На головну</a></div>`;
  document.body.append(modal);
  if (typeof renderCart === 'function') renderCart();
  if (typeof updateCount === 'function') updateCount();
});
