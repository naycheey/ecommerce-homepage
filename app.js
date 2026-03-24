// =========================================================
//  CAROUSEL
// =========================================================
const track   = document.getElementById('carouselTrack');
const dots    = document.querySelectorAll('.dot');
let current   = 0;
const total   = dots.length;
let autoTimer = null;

function goTo(idx) {
  current = (idx + total) % total;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

function startAuto() {
  autoTimer = setInterval(() => goTo(current + 1), 3500);
}

dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(autoTimer); goTo(i); startAuto(); }));

// Touch swipe
let startX = 0;
track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; clearInterval(autoTimer); }, { passive: true });
track.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  startAuto();
});

startAuto();

// =========================================================
//  SEARCH TOGGLE
// =========================================================
const searchBar    = document.getElementById('searchBar');
const searchToggle = document.getElementById('searchToggle');
const searchNavBtn = document.getElementById('searchNavBtn');

function toggleSearch() {
  searchBar.classList.toggle('open');
  if (searchBar.classList.contains('open')) {
    searchBar.querySelector('input').focus();
  }
}

searchToggle.addEventListener('click', toggleSearch);
searchNavBtn.addEventListener('click', toggleSearch);

// =========================================================
//  DISMISS DELIVERY BANNER
// =========================================================
document.getElementById('dismissBanner').addEventListener('click', function () {
  const banner = this.closest('.delivery-banner');
  banner.style.transition = 'height .3s, opacity .3s, padding .3s';
  banner.style.overflow = 'hidden';
  banner.style.opacity = '0';
  banner.style.height = banner.offsetHeight + 'px';
  requestAnimationFrame(() => { banner.style.height = '0'; banner.style.padding = '0'; });
  setTimeout(() => banner.remove(), 350);
});

// =========================================================
//  SIDE DRAWER
// =========================================================
const menuBtn       = document.getElementById('menuBtn');
const sideDrawer    = document.getElementById('sideDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const closeDrawer   = document.getElementById('closeDrawer');

function openDrawer()  { sideDrawer.classList.add('open'); drawerOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeDrawerFn(){ sideDrawer.classList.remove('open'); drawerOverlay.classList.remove('open'); document.body.style.overflow = ''; }

menuBtn.addEventListener('click', openDrawer);
closeDrawer.addEventListener('click', closeDrawerFn);
drawerOverlay.addEventListener('click', closeDrawerFn);

// =========================================================
//  CART
// =========================================================
let cartCount = 3;

function updateCartBadge() {
  document.getElementById('cartBadge').textContent  = cartCount;
  document.getElementById('cartBadge2').textContent = cartCount;
}

function addToCart(btn) {
  cartCount++;
  updateCartBadge();

  btn.textContent = 'Added ✓';
  btn.classList.add('added');
  setTimeout(() => {
    btn.textContent = 'Add to Cart';
    btn.classList.remove('added');
  }, 1200);
}

// =========================================================
//  BOTTOM NAV ACTIVE STATE
// =========================================================
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', function () {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    this.classList.add('active');
  });
});

// =========================================================
//  WISHLIST TOGGLE
// =========================================================
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const active = this.classList.toggle('active');
    this.textContent = active ? '♥' : '♡';
  });
});

// =========================================================
//  CATEGORY CHIP FILTER
// =========================================================
document.querySelectorAll('.category-chip').forEach(chip => {
  chip.addEventListener('click', function () {
    document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
  });
});

// =========================================================
//  FLASH SALE COUNTDOWN
// =========================================================
(function countdown() {
  let end = Date.now() + (2 * 3600 + 34 * 60 + 59) * 1000;

  function tick() {
    const diff = Math.max(0, end - Date.now());
    const h  = Math.floor(diff / 3600000);
    const m  = Math.floor((diff % 3600000) / 60000);
    const s  = Math.floor((diff % 60000) / 1000);
    document.getElementById('hours').textContent   = String(h).padStart(2, '0');
    document.getElementById('minutes').textContent = String(m).padStart(2, '0');
    document.getElementById('seconds').textContent = String(s).padStart(2, '0');
    if (diff > 0) requestAnimationFrame(tick);
  }

  tick();
})();
