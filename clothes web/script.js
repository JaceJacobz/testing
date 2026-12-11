// Preloader
window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    setTimeout(function() {
        preloader.style.display = 'none';
    }, 1000); // 1000 milliseconds = 1 second
});



// search bar functionality


document.getElementById('searchInput').addEventListener('keyup', function() {
    let query = this.value.toLowerCase();
    let products = document.querySelectorAll('.product');

    products.forEach(function(product) {
        let productName = product.querySelector('h3').textContent.toLowerCase();
        let productPrice = product.querySelector('p').textContent.toLowerCase();

        if (productName.includes(query) || productPrice.includes(query)) {
            product.style.display = '';
        } else {
            product.style.display = 'none';
        }
    });
});


// scrolling nav bar effect

document.addEventListener('DOMContentLoaded', function() {
    let lastScrollTop = 0;
    let navbar = document.querySelector('nav');

    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop) {
            // Scroll down - hide navbar
            navbar.style.top = '-100px'; // Adjust value as needed
        } else {
            // Scroll up - show navbar
            navbar.style.top = '0';
        }
        lastScrollTop = scrollTop;
    });
});


// dropdown
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// modal and whatsapp redirecting

// Initialize Cart
let cart = [];

// Add to Cart Functionality
document.querySelectorAll('.product button').forEach((button, index) => {
    button.addEventListener('click', () => {
        const product = button.parentElement;
        const productName = product.querySelector('h3').textContent;
        const productPrice = parseFloat(product.querySelector('p').textContent.replace('₦', ''));

        // Check if product already exists in cart
        const existingProduct = cart.find(item => item.name === productName);
        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({ name: productName, price: productPrice, quantity: 1 });
        }

        updateCart();
    });
});

// Update Cart Display
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;

    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.innerHTML = `
            <p>${item.name} - ₦${item.price} x ${item.quantity}</p>
            <button onclick="removeItem(${index})">Remove</button>
            <button onclick="addItem(${index})">+</button>
            <button onclick="reduceItem(${index})">-</button>
        `;
        cartItems.appendChild(itemElement);
        total += item.price * item.quantity;
    });

    totalPrice.textContent = `₦${total.toFixed(2)}`;
}

// Remove, Add, Reduce Item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function addItem(index) {
    cart[index].quantity++;
    updateCart();
}

function reduceItem(index) {
    cart[index].quantity--;
    if (cart[index].quantity === 0) {
        removeItem(index);
    } else {
        updateCart();
    }
}

// Modal Functionality
const cartModal = document.getElementById('cartModal');
const cartButton = document.getElementById('cartButton');
const closeModal = document.querySelector('.modal-content .close');

cartButton.addEventListener('click', () => {
    cartModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Checkout Button
document.getElementById('checkoutButton').addEventListener('click', () => {

    let message = 'Hello! I would like to order:\n\n';
    let total = 0;

    cart.forEach(item => {
        message += `${item.name} - ₦${item.price} x ${item.quantity}\n`;
        total += item.price * item.quantity;
    });

    message += `\nTotal: ₦${total.toLocaleString()}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/+2349024828663?text=${encodeURIComponent(message)}%0ATotal%20Price:%20₦${total}`;
    window.open(whatsappURL, '_blank');
});



// image preview
// Get the modal and its elements
// Get the modal and its elements
const imageModal = document.getElementById('imagePreviewModal');
const previewImage = document.getElementById('previewImage');
const closePreview = document.querySelector('.close-preview');

// Add click event to all product images
document.querySelectorAll('.preview-image').forEach(image => {
    image.addEventListener('click', () => {
        // Set the modal image source to the clicked image source
        previewImage.src = image.src;

        // Show the modal and trigger animation
        imageModal.style.display = 'flex';
        setTimeout(() => {
            imageModal.classList.add('show');
        }, 10); // Slight delay to ensure transition starts
    });
});

// Close modal when the close button is clicked
closePreview.addEventListener('click', () => {
    // Hide the modal with animation
    imageModal.classList.remove('show');
    setTimeout(() => {
        imageModal.style.display = 'none';
    }, 500); // Match transition duration
});

// Close modal when clicking outside the image
window.addEventListener('click', (event) => {
    if (event.target === imageModal) {
        // Hide the modal with animation
        imageModal.classList.remove('show');
        setTimeout(() => {
            imageModal.style.display = 'none';
        }, 500); // Match transition duration
    }
});





// Show the modal with animation
cartButton.addEventListener('click', () => {
    cartModal.style.display = 'flex'; // Make modal visible
    setTimeout(() => {
        cartModal.classList.add('show'); // Trigger animation
    }, 10); // Delay to allow transition
});

// Hide the modal with animation
closeModal.addEventListener('click', () => {
    cartModal.classList.remove('show'); // Start closing animation
    setTimeout(() => {
        cartModal.style.display = 'none'; // Hide after animation
    }, 400); // Match the transition duration
});

// Close modal when clicking outside modal content
window.addEventListener('click', (event) => {
    if (event.target === cartModal) {
        cartModal.classList.remove('show');
        setTimeout(() => {
            cartModal.style.display = 'none';
        }, 400);
    }
});


// Hamburger Menu Toggle

const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

document.getElementById('hamburger').addEventListener('click', function () {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('show');
});

// Close menu when clicking outside of it
document.addEventListener('click', function (event) {
    if (!navLinks.contains(event.target) && !hamburger.contains(event.target)) {
        navLinks.classList.remove('show');
    }
});
