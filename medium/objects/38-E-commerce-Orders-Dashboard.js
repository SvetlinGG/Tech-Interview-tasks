async function eCommerce(){

    const url = 'https://jsonplaceholder.typicode.com/posts';

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    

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