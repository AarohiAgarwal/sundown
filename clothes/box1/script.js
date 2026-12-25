function addToCart() {
  const notification = document.getElementById('cart-notification');
  notification.classList.remove('hidden');
  notification.style.display = 'block';
  
  setTimeout(() => {
    notification.style.display = 'none';
  }, 2000);
}
