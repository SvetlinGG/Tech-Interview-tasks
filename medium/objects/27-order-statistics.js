function getOrderStatistics(orders) {
    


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

