document.addEventListener('DOMContentLoaded', () => {
    // Menu Data
    const menuData = {
        starters: [
            { name: "Spring Rolls (V)", desc: "Crispy vegetable filling served with sweet chili sauce.", price: "£5.50" },
            { name: "Dim Sum Selection", desc: "Hand-made chicken and prawn dumplings.", price: "£7.95" },
            { name: "Crispy Seaweed", desc: "Lightly fried and seasoned to perfection.", price: "£4.20" },
            { name: "Satay Chicken Skewers", desc: "Grilled with our homemade peanut sauce.", price: "£6.50" }
        ],
        mains: [
            { name: "Sweet & Sour Pork", desc: "Traditional style with pineapple and bell peppers.", price: "£12.95" },
            { name: "Kung Pao Chicken", desc: "Spicy stir-fry with peanuts and chili.", price: "£11.50" },
            { name: "Beef with Black Bean Sauce", desc: "Tender beef slices with savory fermented black beans.", price: "£13.50" },
            { name: "Mapo Tofu (V)", desc: "Soft tofu in a spicy, flavorful Sichuan sauce.", price: "£10.50" }
        ],
        noodles: [
            { name: "Singapore Chow Mein", desc: "Curry-flavored rice noodles with shrimp and pork.", price: "£11.95" },
            { name: "Special Fried Rice", desc: "Wok-fried rice with king prawns, char siu, and peas.", price: "£10.95" },
            { name: "Beef Ho Fun", desc: "Stir-fried flat rice noodles with tender beef.", price: "£12.50" }
        ],
        specials: [
            { name: "Peking Duck", desc: "Crispy duck served with pancakes, leeks, and hoisin sauce.", price: "£18.50" },
            { name: "Sizzling King Prawns", desc: "Served on a hot iron plate with ginger and scallions.", price: "£16.95" }
        ],
        desserts: [
            { name: "Mango Pomelo Sago", desc: "Refreshing chilled mango dessert with grapefruit.", price: "£6.50" },
            { name: "Banana Fritters", desc: "Deep-fried bananas drizzled with maple syrup.", price: "£5.50" }
        ]
    };

    // Menu Tab Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuGrid = document.getElementById('menu-items');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update menu items
            const category = btn.getAttribute('data-category');
            renderMenu(category);
        });
    });

    function renderMenu(category) {
        const items = menuData[category];
        menuGrid.innerHTML = items.map(item => `
            <div class="menu-item" style="animation: fadeInUp 0.5s ease">
                <div class="menu-info">
                    <h4>${item.name}</h4>
                    <p>${item.desc}</p>
                </div>
                <div class="menu-price">${item.price}</div>
            </div>
        `).join('');
    }

    // Reservation Form Handling
    const resForm = document.getElementById('reservation-form');
    if (resForm) {
        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Thank you, ${name}! Your reservation request has been sent. We will contact you shortly.`);
            resForm.reset();
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
