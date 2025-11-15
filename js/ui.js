
    // Hamburger Menu Toggle
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const leftSection = document.querySelector('.left_section');
    
    if (hamburgerMenu && leftSection) {
        hamburgerMenu.addEventListener('click', () => {
            hamburgerMenu.classList.toggle('active');
            leftSection.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburgerMenu.contains(e.target) && !leftSection.contains(e.target)) {
                hamburgerMenu.classList.remove('active');
                leftSection.classList.remove('active');
            }
        });
    }

    // --- Cart, Like, Notification Logic ---
    let cartCount = 0;
    let likeCount = 0;
    let notificationCount = 0;
    const cartBadge = document.querySelector('.cart-badge');
    const cartWrapper = document.querySelector('.cart-wrapper');
    const likeBadge = document.querySelector('.like-badge');
    const likeWrapper = document.querySelector('.like-wrapper');
    const notificationBadge = document.querySelector('.notification-badge');
    const notificationWrapper = document.querySelector('.notification-wrapper');
    // Add to Cart
    document.querySelectorAll('.checkout-btn').forEach((btn) => {
        btn.addEventListener('click', function() {
            cartCount++;
            if(cartBadge) {
                cartBadge.style.display = 'inline-block';
                cartBadge.textContent = cartCount > 9 ? '9+' : cartCount;
                cartBadge.setAttribute('data-count', cartCount);
            }
        });
    });
    // Like (heart) icon toggle
    document.querySelectorAll('.heart-icon').forEach((icon) => {
        icon.addEventListener('click', function() {
            this.classList.toggle('filled');
            likeCount += this.classList.contains('filled') ? 1 : -1;
            if(likeBadge) {
                likeBadge.style.display = likeCount > 0 ? 'inline-block' : 'none';
                likeBadge.textContent = likeCount > 9 ? '9+' : likeCount;
            }
        });
    });
    // Navbar like icon toggles all product hearts
    if(likeWrapper) {
        likeWrapper.addEventListener('click', function() {
            document.querySelectorAll('.heart-icon').forEach((icon) => {
                icon.classList.toggle('filled');
            });
            likeCount = document.querySelectorAll('.heart-icon.filled').length;
            if(likeBadge) {
                likeBadge.style.display = likeCount > 0 ? 'inline-block' : 'none';
                likeBadge.textContent = likeCount > 9 ? '9+' : likeCount;
            }
        });
    }
    // Notification system
    if(notificationWrapper) {
        const notifications = [
            { title: 'Welcome!', message: 'Welcome to Aamazon 9.0', time: '1m ago' },
            { title: 'New Deals', message: 'Check out our latest deals', time: '5m ago' },
            { title: 'Order Update', message: 'Your order has been shipped', time: '10m ago' }
        ];

        // Create notification dropdown
        const dropdown = document.createElement('div');
        dropdown.className = 'notification-dropdown';
        notifications.forEach(notif => {
            const item = document.createElement('div');
            item.className = 'notification-item';
            item.innerHTML = `
                <div class="notification-content">
                    <div class="notification-title">${notif.title}</div>
                    <div class="notification-message">${notif.message}</div>
                    <div class="notification-time">${notif.time}</div>
                </div>
            `;
            dropdown.appendChild(item);
        });
        notificationWrapper.appendChild(dropdown);

        // Toggle notifications on click
        notificationWrapper.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdown.classList.toggle('active');
            notificationCount = notifications.length;
            if(notificationBadge) {
                notificationBadge.style.display = 'inline-block';
                notificationBadge.textContent = notificationCount > 9 ? '9+' : notificationCount;
            }
            document.querySelector('.notification-icon')?.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if(!notificationWrapper.contains(e.target)) {
                dropdown.classList.remove('active');
                document.querySelector('.notification-icon')?.classList.remove('active');
            }
        });
    }

    // Lazy Loading Images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => {
        img.classList.add('lazy-load');
        imageObserver.observe(img);
    });

    // Touch-friendly category scroll
    const iconContainer = document.querySelector('.icon_container');
    let isScrolling = false;
    let startX;
    let scrollLeft;

    if (iconContainer) {
        iconContainer.addEventListener('touchstart', (e) => {
            isScrolling = true;
            startX = e.touches[0].pageX - iconContainer.offsetLeft;
            scrollLeft = iconContainer.scrollLeft;
        });

        iconContainer.addEventListener('touchmove', (e) => {
            if (!isScrolling) return;
            e.preventDefault();
            const x = e.touches[0].pageX - iconContainer.offsetLeft;
            const walk = (x - startX) * 2;
            iconContainer.scrollLeft = scrollLeft - walk;
        });

        iconContainer.addEventListener('touchend', () => {
            isScrolling = false;
        });
    }

    // Add loading states for dynamic content
    const productContainer = document.querySelector('.product_container');
    if (productContainer) {
        const loadingState = document.createElement('div');
        loadingState.className = 'loading-state';
        loadingState.innerHTML = `
            <div class="loading-spinner"></div>
            <p>Loading products...</p>
        `;
        
        // Show loading state before loading products
        productContainer.insertBefore(loadingState, productContainer.firstChild);
        
        // Remove loading state after content is loaded
        window.addEventListener('load', () => {
            loadingState.remove();
        });
    }

document.addEventListener("click", function (e) {
  // ignore Add to Cart or Remove button clicks
  if (e.target.closest(".checkout-btn") || e.target.closest(".remove-btn")) return;

  // find which product card was clicked
  const productCard = e.target.closest(".product_img");
  if (!productCard) return;

  // get the product id
  const id = productCard.dataset.id;
  if (!id) return;

  // navigate to product.html with the id in the URL
  window.location.href = `product.html?id=${encodeURIComponent(id)}`;
});


   