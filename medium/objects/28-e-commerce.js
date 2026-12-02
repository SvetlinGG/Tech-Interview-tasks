function getSalesAnalytics(sales) {

    let result = [];
    let productObj = {};
    const totalSpendSet = new Set();
    let productQuantity = {};

    for ( let sale of sales ){
        
        if (!productObj[sale.customer]){
            productObj[sale.customer] = {
                    product: '',
                    category: "",
                    totalQuantity: 0,
                    totalRevenue: 0,
                    totalOrders: 0,
                    uniqueCustomers: 0
                }
        }
        if ( sale.status === 'completed'){
            for ( let item of sale.products){
                totalSpendSet.add(item.name);
                productObj[sale.customer].totalRevenue += item.price * item.quantity;

                if (!productQuantity[sale.customer]){
                    productQuantity[sale.customer] = {};
                }
                if (!productQuantity[sale.customer][item.name]){
                    productQuantity[sale.customer][item.name] = 0;
                }
                productQuantity[sale.customer][item.name] += item.quantity
            }
        }
    }
    result = Object.values(productObj);
    console.log(result);
    
    console.log(result[0]);
    console.log(result[1]);
    console.log(result[2]);
    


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
]);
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

// expected output:
// {
//     product: "Laptop",
//     category: "Electronics",
//     totalQuantity: 3,
//     totalRevenue: 2700,
//     totalOrders: 2,
//     uniqueCustomers: 2
// }