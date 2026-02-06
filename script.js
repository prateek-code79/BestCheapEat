// Sample Food Data
const foodData = [
    {
        id: 1,
        name: "Margherita Pizza",
        cuisine: "pizza",
        rating: 4.5,
        reviews: 320,
        image: "https://via.placeholder.com/400x200?text=Margherita+Pizza",
        zomatoPrice: 299,
        zomatoDiscount: 20,
        swiggySPrice: 349,
        swiggysDiscount: 10,
        deliveryTime: "25-35 min"
    },
    {
        id: 2,
        name: "Classic Burger Combo",
        cuisine: "burger",
        rating: 4.3,
        reviews: 450,
        image: "https://via.placeholder.com/400x200?text=Burger+Combo",
        zomatoPrice: 199,
        zomatoDiscount: 30,
        swiggySPrice: 229,
        swiggysDiscount: 15,
        deliveryTime: "20-30 min"
    },
    {
        id: 3,
        name: "Hyderabadi Biryani",
        cuisine: "biryani",
        rating: 4.7,
        reviews: 580,
        image: "https://via.placeholder.com/400x200?text=Biryani",
        zomatoPrice: 249,
        zomatoDiscount: 15,
        swiggySPrice: 269,
        swiggysDiscount: 20,
        deliveryTime: "30-40 min"
    },
    {
        id: 4,
        name: "Honey Chilli Chicken",
        cuisine: "chinese",
        rating: 4.4,
        reviews: 340,
        image: "https://via.placeholder.com/400x200?text=Honey+Chilli",
        zomatoPrice: 279,
        zomatoDiscount: 25,
        swiggySPrice: 299,
        swiggysDiscount: 10,
        deliveryTime: "25-35 min"
    },
    {
        id: 5,
        name: "Chocolate Truffle Cake",
        cuisine: "dessert",
        rating: 4.6,
        reviews: 250,
        image: "https://via.placeholder.com/400x200?text=Chocolate+Cake",
        zomatoPrice: 179,
        zomatoDiscount: 35,
        swiggySPrice: 199,
        swiggysDiscount: 20,
        deliveryTime: "15-25 min"
    },
    {
        id: 6,
        name: "Butter Chicken with Naan",
        cuisine: "biryani",
        rating: 4.8,
        reviews: 620,
        image: "https://via.placeholder.com/400x200?text=Butter+Chicken",
        zomatoPrice: 319,
        zomatoDiscount: 18,
        swiggySPrice: 349,
        swiggysDiscount: 12,
        deliveryTime: "30-40 min"
    },
    {
        id: 7,
        name: "Paneer Tikka Pizza",
        cuisine: "pizza",
        rating: 4.5,
        reviews: 280,
        image: "https://via.placeholder.com/400x200?text=Paneer+Pizza",
        zomatoPrice: 349,
        zomatoDiscount: 20,
        swiggySPrice: 379,
        swiggysDiscount: 15,
        deliveryTime: "25-35 min"
    },
    {
        id: 8,
        name: "Spicy Szechuan Noodles",
        cuisine: "chinese",
        rating: 4.2,
        reviews: 190,
        image: "https://via.placeholder.com/400x200?text=Szechuan",
        zomatoPrice: 189,
        zomatoDiscount: 40,
        swiggySPrice: 219,
        swiggysDiscount: 25,
        deliveryTime: "20-30 min"
    }
];

// Hot Deals Data
const dealsData = [
    {
        discount: "50% OFF",
        title: "On First Order",
        code: "FIRST50",
        platform: "zomato",
        minOrder: "Min. ₹200"
    },
    {
        discount: "40% OFF",
        title: "Upto ₹100 Cashback",
        code: "SWIGGY40",
        platform: "swiggy",
        minOrder: "Min. ₹150"
    },
    {
        discount: "₹100 OFF",
        title: "On Orders Above ₹500",
        code: "SAVE100",
        platform: "zomato",
        minOrder: "Min. ₹500"
    },
    {
        discount: "30% OFF",
        title: "Weekend Special",
        code: "WEEKEND30",
        platform: "swiggy",
        minOrder: "Min. ₹250"
    }
];

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    displayResults(foodData);
    displayDeals();
});

// Display Food Results
function displayResults(items) {
    const container = document.getElementById('resultsContainer');
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fas fa-search"></i>
                <p>No food items found. Try different filters!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(food => {
        const zomatoFinalPrice = food.zomatoPrice - (food.zomatoPrice * food.zomatoDiscount / 100);
        const swiggayFinalPrice = food.swiggySPrice - (food.swiggySPrice * food.swiggysDiscount / 100);
        const cheapest = zomatoFinalPrice < swiggayFinalPrice ? 'zomato' : 'swiggy';
        const savings = Math.abs(zomatoFinalPrice - swiggayFinalPrice).toFixed(0);

        return `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}" class="food-card-image">
                <div class="food-card-content">
                    <h3 class="food-name">${food.name}</h3>
                    
                    <div class="food-rating">
                        <span class="stars">
                            ${'⭐'.repeat(Math.floor(food.rating))}
                        </span>
                        <span>${food.rating} (${food.reviews} reviews)</span>
                    </div>

                    <span class="cuisine-tag">${capitalize(food.cuisine)}</span>

                    <div class="price-comparison">
                        <div class="price-row">
                            <span class="platform-name">
                                <i class="fas fa-store"></i> Zomato
                            </span>
                            <div>
                                <span class="price-badge">₹${zomatoFinalPrice.toFixed(0)}</span>
                                <span class="discount-badge">${food.zomatoDiscount}% OFF</span>
                            </div>
                        </div>
                        <div style="font-size: 0.85rem; color: #999; margin: 5px 0;">
                            <span style="text-decoration: line-through;">₹${food.zomatoPrice}</span>
                        </div>

                        <hr style="margin: 10px 0; border: none; border-top: 1px solid #ddd;">

                        <div class="price-row">
                            <span class="platform-name">
                                <i class="fas fa-bike"></i> Swiggy
                            </span>
                            <div>
                                <span class="price-badge">₹${swiggayFinalPrice.toFixed(0)}</span>
                                <span class="discount-badge">${food.swiggysDiscount}% OFF</span>
                            </div>
                        </div>
                        <div style="font-size: 0.85rem; color: #999; margin: 5px 0;">
                            <span style="text-decoration: line-through;">₹${food.swiggySPrice}</span>
                        </div>
                    </div>

                    <div class="cheapest-tag">
                        ✓ Cheapest on <strong>${capitalize(cheapest)}</strong> - Save ₹${savings}
                    </div>

                    <div style="font-size: 0.9rem; color: #666; margin-bottom: 15px;">
                        <i class="fas fa-clock"></i> ${food.deliveryTime}
                    </div>

                    <div class="action-buttons">
                        <a href="https://www.zomato.com" target="_blank" class="btn btn-zomato">
                            <i class="fas fa-external-link-alt"></i> Zomato
                        </a>
                        <a href="https://www.swiggy.com" target="_blank" class="btn btn-swiggy">
                            <i class="fas fa-external-link-alt"></i> Swiggy
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Display Hot Deals
function displayDeals() {
    const container = document.getElementById('dealsContainer');
    
    container.innerHTML = dealsData.map((deal, index) => `
        <div class="deal-card">
            <div class="deal-discount">${deal.discount}</div>
            <div class="deal-title">${deal.title}</div>
            <div style="font-size: 0.9rem; margin-bottom: 10px;">${deal.minOrder}</div>
            <div class="deal-code">${deal.code}</div>
            <a href="${deal.platform === 'zomato' ? 'https://www.zomato.com' : 'https://www.swiggy.com'}" 
               target="_blank" class="deal-btn">
                Get Deal <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `).join('');
}

// Filter Results
function filterResults() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const cuisineFilter = document.getElementById('cuisineFilter').value.toLowerCase();
    const priceFilter = document.getElementById('priceFilter').value;
    const ratingFilter = document.getElementById('ratingFilter').value;

    let filtered = foodData.filter(food => {
        // Search filter
        const matchesSearch = food.name.toLowerCase().includes(searchTerm) || 
                             food.cuisine.toLowerCase().includes(searchTerm);
        
        // Cuisine filter
        const matchesCuisine = !cuisineFilter || food.cuisine === cuisineFilter;
        
        // Price filter
        let matchesPrice = true;
        if (priceFilter === 'budget') matchesPrice = food.zomatoPrice < 200;
        if (priceFilter === 'moderate') matchesPrice = food.zomatoPrice >= 200 && food.zomatoPrice <= 500;
        if (priceFilter === 'premium') matchesPrice = food.zomatoPrice > 500;
        
        // Rating filter
        let matchesRating = true;
        if (ratingFilter) matchesRating = food.rating >= parseFloat(ratingFilter);
        
        return matchesSearch && matchesCuisine && matchesPrice && matchesRating;
    });

    displayResults(filtered);
}

// Search Food
function searchFood() {
    filterResults();
}

// Scroll to Compare Section
function scrollToCompare() {
    document.getElementById('compare').scrollIntoView({ behavior: 'smooth' });
}

// Helper function to capitalize
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Handle Contact Form Submit
function handleSubmit(event) {
    event.preventDefault();
    alert('Thank you for reaching out! We\'ll get back to you soon.');
    event.target.reset();
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});