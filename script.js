// Mobile Navigation Toggle
        document.querySelector('.hamburger').addEventListener('click', function() {
            document.querySelector('.nav-links').classList.toggle('active');
        });

        // Search Functionality
        const searchInput = document.getElementById('search-input');
        const searchButton = document.getElementById('search-btn');
        const productCards = document.querySelectorAll('.product-card');
        
        function filterProducts() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            let foundResults = false;
            
            productCards.forEach(card => {
                const productName = card.querySelector('.product-name').textContent.toLowerCase();
                
                if (productName.includes(searchTerm)) {
                    card.style.display = 'block';
                    foundResults = true;
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Show no results message if needed
            const noResults = document.querySelector('.no-results');
            if (!foundResults) {
                if (!noResults) {
                    const productsGrid = document.querySelector('.products-grid');
                    const message = document.createElement('div');
                    message.className = 'no-results';
                    message.textContent = 'No products found matching your search.';
                    productsGrid.appendChild(message);
                }
            } else if (noResults) {
                noResults.remove();
            }
        }
        
        searchButton.addEventListener('click', filterProducts);
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                filterProducts();
            }
        });

        // Category Filtering
        const tabButtons = document.querySelectorAll('.tab-btn');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                tabButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get selected category
                const category = this.getAttribute('data-category');
                
                // Filter products
                productCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
                
                // Remove any existing no results messages
                const noResults = document.querySelector('.no-results');
                if (noResults) {
                    noResults.remove();
                }
            });
        });

        // Add to Cart Functionality
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        const cartCount = document.querySelector('.cart-count');
        let count = 0;
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productName = this.getAttribute('data-name');
                const productPrice = this.getAttribute('data-price');
                
                // Update cart count
                count++;
                cartCount.textContent = count;
                
                // Animation effect
                this.innerHTML = '<i class="fas fa-check"></i>';
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-plus"></i>';
                }, 1000);
            });
        });

        // Sticky Header
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.padding = '10px 0';
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            } else {
                header.style.padding = '15px 0';
                header.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            }
        });