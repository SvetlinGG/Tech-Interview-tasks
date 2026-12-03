function getSalesAnalytics(sales) {

    let result = [];
    let productsObj = {};

    for (let i = 0; i < sales.length; i++) {
        const order = sales[i];
        if (order.status !== 'completed') continue;

        for (let j = 0; j < order.products.length; j++) {
            const product = order.products[j];
            const key = product.name;

            if (!productsObj[key]) {
                productsObj[key] = {
                    product: product.name,
                    category: product.category,
                    totalQuantity: 0,
                    totalRevenue: 0,
                    totalOrders: new Set(),
                    uniqueCustomers: new Set()
                };
            }

            const obj = productsObj[key];
            obj.totalQuantity += product.quantity;
            obj.totalRevenue += product.price * product.quantity;
            obj.totalOrders.add(order.orderId);
            obj.uniqueCustomers.add(order.customer);
        }
    }

    result = Object.values(productsObj);
    console.log(result);
    console.log(result[0]);
    console.log(result[1]);
    console.log(result[2]);
    console.log(result[3]);
    
    
    

    
    


}
getSalesAnalytics([
    {
        orderId: 1,
        customer: "Peter",
        status: "completed",
        products: [
            { name: "Laptop", category: "Electronics", price: 900, quantity: 1 },
            { name: "Mouse", category: "Accessories", price: 30, quantity: 2 }
        ]
    },
    {
        orderId: 2,
        customer: "Maria",
        status: "completed",
        products: [
            { name: "Monitor", category: "Electronics", price: 250, quantity: 2 }
        ]
    },
    {
        orderId: 3,
        customer: "Peter",
        status: "pending",
        products: [
            { name: "Keyboard", category: "Accessories", price: 80, quantity: 1 }
        ]
    },
    {
        orderId: 4,
        customer: "Ivan",
        status: "completed",
        products: [
            { name: "Laptop", category: "Electronics", price: 900, quantity: 2 }
        ]
    },
    {
        orderId: 5,
        customer: "Maria",
        status: "completed",
        products: [
            { name: "Mouse", category: "Accessories", price: 30, quantity: 3 },
            { name: "Keyboard", category: "Accessories", price: 80, quantity: 1 }
        ]
    }
])

// За всеки продукт изчисли:
// 1. product – име на продукта.
// 2. category – категория.
// 3. totalQuantity – общо продадено количество.
// 4. totalRevenue – общ оборот от продукта.
// 5. totalOrders – в колко различни завършени поръчки присъства продуктът.
// 6. uniqueCustomers – брой различни клиенти, закупили продукта.
// Правила
// - Анализирай само поръчки със статус completed.
// - Един продукт трябва да присъства само веднъж в резултата.
// - Не променяй оригиналния масив.
// - Брой уникални клиенти и поръчки, а не записи.
// - Функцията трябва да работи с празен масив.
// - Можеш да използваш стандартните JavaScript методи и структури от данни.

// expected output: for Laptop 
// {
//     product: "Laptop",
//     category: "Electronics",
//     totalQuantity: 3,
//     totalRevenue: 2700,
//     totalOrders: 2,
//     uniqueCustomers: 2
// }
