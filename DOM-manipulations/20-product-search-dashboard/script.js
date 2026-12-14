async function searchDashboard(){

    const url = 'https://fakestoreapi.com/products';

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();

        let products = [];

        // async function fetchProducts() {}

        // function renderProducts(productsToRender) {}

        // function populateCategories() {}

        // function filterProducts() {}
    } catch (error) {
        console.error(error);
        throw error;
    }
    



};
searchDashboard();