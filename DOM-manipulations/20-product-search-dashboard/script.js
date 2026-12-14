async function fetchProducts(){

    const url = 'https://fakestoreapi.com/products';
    let products = [];

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();

        let input = document.getElementById('searchInput');
        let select = document.getElementById('categoryFilter');
        let container = document.getElementById('productContainer');
        let message = document.getElementById('message');

        function renderProducts(productsToRender) {
            container.textContent = productsToRender.map(product => `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.title}">
                    <h3>${product.title}</h3>
                    <p class="price">$${product.price}</p>
                    <p class="category">${product.category}</p>
                    <p class="description">${product.description}</p>
                </div>
            `).join('');
        }

        // function populateCategories() {}

        // function filterProducts() {}
    } catch (error) {
        console.error(error);
        throw error;
    }
    



};
fetchProducts();