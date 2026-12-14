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


        // function renderProducts(productsToRender) {}

        // function populateCategories() {}

        // function filterProducts() {}
    } catch (error) {
        console.error(error);
        throw error;
    }
    



};
fetchProducts();