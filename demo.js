document.addEventListener('DOMContentLoaded', function() {
    const productCards = Array.from(document.querySelectorAll('.product-card'));
    const searchInput = document.getElementById('menuSearch');
    const categoryButtons = Array.from(document.querySelectorAll('.category-chip'));
    const cartPanel = document.getElementById('demoCart');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const orderDialog = document.getElementById('orderDialog');
    let activeCategory = 'all';

    function updateCart() {
        let count = 0;
        let total = 0;

        productCards.forEach(function(card) {
            const quantity = Number(card.querySelector('output').value) || 0;
            count += quantity;
            total += quantity * Number(card.dataset.price);
        });

        cartCount.textContent = count;
        cartTotal.textContent = formatPrice(total);
        cartPanel.hidden = count === 0;
    }

    function formatPrice(amount) {
        return 'Rp ' + amount.toLocaleString('id-ID');
    }

    function filterProducts() {
        const searchTerm = (searchInput.value || '').trim().toLocaleLowerCase('id');
        let visibleCount = 0;

        productCards.forEach(function(card) {
            const matchesSearch = card.dataset.name.includes(searchTerm);
            const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
            const isVisible = matchesSearch && matchesCategory;
            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        document.querySelector('.empty-products').hidden = visibleCount > 0;
    }

    productCards.forEach(function(card) {
        card.querySelectorAll('[data-change]').forEach(function(button) {
            button.addEventListener('click', function() {
                const output = card.querySelector('output');
                const currentQuantity = Number(output.value) || 0;
                output.value = Math.max(0, currentQuantity + Number(button.dataset.change));
                updateCart();
            });
        });
    });

    categoryButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            categoryButtons.forEach(function(chip) {
                chip.classList.toggle('active', chip === button);
            });
            activeCategory = button.dataset.category;
            filterProducts();
        });
    });

    searchInput.addEventListener('input', filterProducts);

    document.getElementById('reviewOrder').addEventListener('click', function() {
        const customerName = document.getElementById('demoName').value.trim() || 'Tamu demo';
        const tableNumber = document.getElementById('demoTable').value.trim() || '-';
        const itemsList = document.getElementById('orderItems');
        let total = 0;

        itemsList.replaceChildren();
        productCards.forEach(function(card) {
            const quantity = Number(card.querySelector('output').value) || 0;
            if (!quantity) return;

            const itemTotal = quantity * Number(card.dataset.price);
            total += itemTotal;
            const item = document.createElement('li');
            const itemName = document.createElement('span');
            const itemPrice = document.createElement('strong');
            itemName.textContent = card.querySelector('h2').textContent + ' × ' + quantity;
            itemPrice.textContent = formatPrice(itemTotal);
            item.append(itemName, itemPrice);
            itemsList.append(item);
        });

        document.getElementById('orderCustomer').textContent = customerName + ' · Meja ' + tableNumber;
        document.getElementById('dialogTotal').textContent = formatPrice(total);
        orderDialog.showModal();
    });

    document.getElementById('closeOrder').addEventListener('click', function() {
        orderDialog.close();
    });
});
