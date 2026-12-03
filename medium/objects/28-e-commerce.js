function getSalesAnalytics(sales) {
    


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