// Smooth scroll for header links
document.querySelectorAll('header nav a').forEach(link => {
    if (link.getAttribute('href').startsWith('#')) {
        link.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(link.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
});

const products = {
    hdmatte: [
        { name: "Wild Tonight", img: "./images/WildTonight.png", price: "₱95" },
        { name: "Ache", img: "./images/Ache.png", price: "₱95" },
        { name: "La Luna", img: "./images/LaLuna.png", price: "₱95" }
    ],
    lipcheek: [
        { name: "Get Right", img: "./images/GetRight.png", price: "₱89" },
        { name: "Criminal", img: "./images/Criminal.png", price: "₱89" },
        { name: "Blessed", img: "./images/Blessed.png", price: "₱89" }
    ],
    powderymatte: [
        { name: "Classic", img: "./images/Classic.png", price: "₱119" },
        { name: "Kanako", img: "./images/Kanako.png", price: "₱119" },
        { name: "Neumun", img: "./images/Neumun.png", price: "₱119" }
    ],
    velvet: [
        { name: "1999", img: "./images/1999.png", price: "₱109" },
        { name: "Fake Faces", img: "./images/FakeFaces.png", price: "₱109" },
        { name: "Breathe", img: "./images/Breathe.png", price: "₱109" }
    ],
    magicgloss: [
        { name: "Surreal", img: "./images/Surreal.png", price: "₱112" }
    ]
};

const shadeSection = document.getElementById('shades-section');
const shadeTitle = document.getElementById('shades-title');
const shadeGrid = document.getElementById('shades-grid');
const closeBtn = document.getElementById('close-shades');
const cartCount = document.getElementById('cart-count');

// ✅ Add to Cart function (saves items in localStorage)
function addToCart(shade) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(shade);
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update count in header
    cartCount.textContent = cart.length;
}

// ✅ Show product shades
document.querySelectorAll('.product-card').forEach(card => {
    card.querySelector('.view-btn').addEventListener('click', () => {
        const key = card.dataset.shades;
        shadeTitle.textContent = card.querySelector('h3').textContent + " Shades";
        shadeGrid.innerHTML = '';

        products[key].forEach(shade => {
            const div = document.createElement('div');
            div.classList.add('product-card');
            div.innerHTML = `
                <img src="${shade.img}" alt="${shade.name}">
                <h3>${shade.name}</h3>
                <p class="shade-price">${shade.price}</p>
                <button class="add-cart-btn">Add to Cart</button>
            `;
            shadeGrid.appendChild(div);

            // Add click listener for Add to Cart button
            div.querySelector('.add-cart-btn').addEventListener('click', () => {
                addToCart(shade);
            });
        });

        shadeSection.style.display = 'block';
        shadeSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// ✅ Close Shades
closeBtn.addEventListener('click', () => {
    shadeSection.style.display = 'none';
});

// ✅ Restore cart count on page load
window.addEventListener('DOMContentLoaded', () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartCount.textContent = cart.length;
});

// ✅ Shop Now button scrolls to products
document.getElementById('shop-now').addEventListener('click', () => {
    document.querySelector('#products').scrollIntoView({
        behavior: 'smooth'
    });
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});
