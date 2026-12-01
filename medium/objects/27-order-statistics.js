function getOrderStatistics(orders) {

    let result = [];
    let orderObj = {};
    let orderStatus = {}
    const totalSpendSet = new Set()
    let productQuantities = {};

    for ( let order of orders) {

        if (!orderStatus[order.customer]){
            orderStatus[order.customer] = {};
        }

        if (!orderStatus[order.customer][order.status]){
            orderStatus[order.customer][order.status] = 0;
        }
        orderStatus[order.customer][order.status] ++;

        if (!orderObj[order.customer]){
            orderObj[order.customer] = {
                    customer: order.customer,
                    totalOrders: 0,
                    completedOrders: 0,
                    cancelledOrders: 0,
                    totalSpent: 0,
                    mostPurchasedProduct: ""
            }
        }

        orderObj[order.customer].totalOrders += 1;



        if (order.status === "completed") {
            orderObj[order.customer].completedOrders +=1;
            for (let item of order.items) {
                totalSpendSet.add(item.name)
                orderObj[order.customer].totalSpent += item.price * item.quantity;

                if (!productQuantities[order.customer]) {
                    productQuantities[order.customer] = {};
                }
                if (!productQuantities[order.customer][item.name]) {
                    productQuantities[order.customer][item.name] = 0;
                }
                productQuantities[order.customer][item.name] += item.quantity;
        }
        }
        if (order.status === "cancelled") {
            orderObj[order.customer].cancelledOrders +=1;
        }
    }
    // for ( let customer in orderStatus) {
    //     let maxPurchased = 0;
    //     for ( let product in orderStatus[customer]){
    //         if ( orderStatus[customer][product] > maxPurchased){
    //             maxPurchased = orderStatus[customer][product];
    //             orderObj[customer].mostPurchasedProduct = product;
    //         }
    //     }
    // }

    for (let customer in productQuantities) {
        let maxQuantity = 0;
        for (let product in productQuantities[customer]) {
            if (productQuantities[customer][product] > maxQuantity) {
                maxQuantity = productQuantities[customer][product];
                orderObj[customer].mostPurchasedProduct = product;
            }
        }
    }


    result = Object.values(orderObj);
    return result
    
    

}
getOrderStatistics([
    {
        id: 101,
        customer: "Peter",
        status: "completed",
        items: [
            { name: "Keyboard", price: 80, quantity: 1 },
            { name: "Mouse", price: 30, quantity: 2 }
        ]
    },
    {
        id: 102,
        customer: "Maria",
        status: "pending",
        items: [
            { name: "Monitor", price: 250, quantity: 1 }
        ]
    },
    {
        id: 103,
        customer: "Peter",
        status: "completed",
        items: [
            { name: "Laptop", price: 900, quantity: 1 }
        ]
    },
    {
        id: 104,
        customer: "Ivan",
        status: "cancelled",
        items: [
            { name: "Keyboard", price: 80, quantity: 2 }
        ]
    },
    {
        id: 105,
        customer: "Maria",
        status: "completed",
        items: [
            { name: "Mouse", price: 30, quantity: 1 },
            { name: "Headphones", price: 120, quantity: 1 }
        ]
    }
]);
// За всеки клиент изчисли:
// 1. customer – име на клиента.
// 2. totalOrders – общ брой поръчки.
// 3. completedOrders – брой завършени поръчки.
// 4. cancelledOrders – брой отказани поръчки.
// 5. totalSpent – обща стойност на завършените поръчки.
// 6. mostPurchasedProduct – продуктът с най-голямо общо закупено количество.
// Допълнителни изисквания
// - Всеки клиент трябва да присъства само веднъж.
// - В totalSpent включвай само поръчки със статус completed.
// - В mostPurchasedProduct отчитай количествата само от завършени поръчки.
// - Ако два продукта имат еднакво количество, можеш да върнеш който и да е.
// - Не променяй оригиналния масив.
// - Функцията трябва да работи и с празен масив.

// expected output: for Peter ( for example)
// {
//     customer: "Peter",
//     totalOrders: 2,
//     completedOrders: 2,
//     cancelledOrders: 0,
//     totalSpent: 1000,
//     mostPurchasedProduct: "Laptop"
// }

