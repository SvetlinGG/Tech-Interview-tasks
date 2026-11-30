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