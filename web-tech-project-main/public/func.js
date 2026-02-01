/* MOBILE MENU */

let menu = document.querySelector('#menuicon');
let navlist = document.querySelector('.navlist');

menu.onclick = (e) => {
  e.stopPropagation(); // prevent outside click
  menu.classList.toggle('bx-x');
  navlist.classList.toggle('open');
};

// Prevent closing when clicking inside menu
navlist.addEventListener('click', (e) => {
  e.stopPropagation();
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (
    navlist.classList.contains('open') &&
    !navlist.contains(e.target) &&
    !menu.contains(e.target)
  ) {
    navlist.classList.remove('open');
    menu.classList.remove('bx-x');
  }
});

// Close menu when clicking a link
document.querySelectorAll('.navlist a').forEach(link => {
  link.addEventListener('click', () => {
    navlist.classList.remove('open');
    menu.classList.remove('bx-x');
  });
});


/* SLIDER */

let slides = document.querySelectorAll('.slide');
let dots = document.querySelectorAll('.dot');
let currentIndex = 0;
let interval;

function showSlide(index) {
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));

  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentIndex = index;
}

function nextSlide() {
  showSlide((currentIndex + 1) % slides.length);
}

function prevSlide() {
  showSlide((currentIndex - 1 + slides.length) % slides.length);
}

function startAuto() {
  interval = setInterval(nextSlide, 5000);
}

function stopAuto() {
  clearInterval(interval);
}

document.querySelector('.next').addEventListener('click', () => {
  nextSlide();
  stopAuto();
  startAuto();
});

document.querySelector('.prev').addEventListener('click', () => {
  prevSlide();
  stopAuto();
  startAuto();
});

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    showSlide(parseInt(dot.dataset.index));
    stopAuto();
    startAuto();
  });
});

document.querySelector('.slider').addEventListener('mouseenter', stopAuto);
document.querySelector('.slider').addEventListener('mouseleave', startAuto);

startAuto();


/* CART */

let cart = document.querySelector('.cart');
let cartIcon = document.querySelector('#carticon');
let cartItems = document.querySelector('.cart-items');
let cartCount = document.querySelector('.cart-count');
let cartTotal = document.querySelector('.cart-total');
let closeBtn = document.querySelector('.cart-close');
let overlay = document.querySelector('.cart-overlay');

let cartData = JSON.parse(localStorage.getItem('cart')) || [];

// Open cart
cartIcon.addEventListener('click', () => {
  cart.classList.add('open');
  overlay.classList.add('show');
});

// Close cart
closeBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

function closeCart() {
  cart.classList.remove('open');
  overlay.classList.remove('show');
}

// Update cart UI
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cartData.forEach((item, index) => {
    total += item.price;

    let div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <span>${item.name}</span>
      <span>$${item.price}</span>
      <button class="remove-btn" data-index="${index}">x</button>
    `;
    cartItems.appendChild(div);
  });

  cartTotal.innerText = `Total: $${total}`;
  cartCount.innerText = cartData.length;

  localStorage.setItem('cart', JSON.stringify(cartData));
}

// Add to cart
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    let card = e.target.closest('.product-card');
    let name = card.querySelector('h3').innerText;
    let price = parseInt(card.querySelector('p').innerText.replace('$', ''));

    cartData.push({ name, price });
    updateCart();
  });
});

// Remove item
cartItems.addEventListener('click', (e) => {
  if (e.target.classList.contains('remove-btn')) {
    cartData.splice(e.target.dataset.index, 1);
    updateCart();
  }
});

// Load cart on refresh
updateCart();

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    preloader.style.transition = 'opacity 0.7s ease';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 2000); // match the transition
});

