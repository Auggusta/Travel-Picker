function initBurger() {
  const burgerBtn = document.getElementById('burger-btn');
  const menu = document.querySelector('.menu');
  if (burgerBtn && menu) {
    burgerBtn.addEventListener('click', function() {
      burgerBtn.classList.toggle('header__burger_active');
      menu.classList.toggle('menu_open');
      document.body.classList.toggle('no-scroll');
    });
  }
}
