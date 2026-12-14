async function eCommerce(){

    const url = 'https://jsonplaceholder.typicode.com/posts';

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();

        const userData = data.reduce((acc, item) => {

            acc.totalOrders ++;

            const order = item.userId;
            if (!acc.ordersByCustomer[order]){
                acc.ordersByCustomer[order] = 0;
            }
            acc.ordersByCustomer[order] += 1;

            if (!acc.ordersList[item.userId] ){
                acc.ordersList[item.userId] = [];
            }
            acc.ordersList[item.userId].push(item.title);

            const customersSorted = Object.entries(acc.ordersByCustomer)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(entry => entry[0]);

            acc.customersWithMostOrders = customersSorted;

            return acc;

        }, {
            totalOrders: 0,
            ordersByCustomer: {},
            ordersList: {},
            customersWithMostOrders: {}
        });

        return userData;
    } catch (error) {
        console.error(error);
        throw error;
    }
    
    
    

}
eCommerce();

// expected output:
// {
//     totalOrders: 100,
//     ordersByCustomer: {
//         1: 10,
//         2: 10
//         // ...
//     },
//     ordersList: {
//         1: ["Order title 1", "Order title 2"]
//         // ...
//     },
//     customersWithMostOrders: [1, 2, 3]
// }