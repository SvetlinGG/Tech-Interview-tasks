function getCategoryReport(products) {

    

    return products.reduce((acc, p) => {
        if(!acc[p.category]){
            acc[p.category] = {
                totalProducts: 0,
                totalStock: 0,
                totalValue: 0
            }
        }
        acc[p.category].totalProducts += 1;
        acc[p.category].totalStock += p.quantity;
        acc[p.category].totalValue += p.price * p.quantity;
        return acc;
    }, {})
    
    


}
getCategoryReport([
  { id: 1, name: "Shampoo", category: "Cosmetics", price: 8, quantity: 120 },
  { id: 2, name: "Detergent", category: "Cleaning", price: 12, quantity: 45 },
  { id: 3, name: "Soap", category: "Cosmetics", price: 3, quantity: 200 },
  { id: 4, name: "Dishwasher Gel", category: "Cleaning", price: 15, quantity: 0 },
  { id: 5, name: "Body Lotion", category: "Cosmetics", price: 10, quantity: 8 },
  { id: 6, name: "Floor Cleaner", category: "Cleaning", price: 7, quantity: 60 }
]);

// expected output:

// {
//     Cosmetics: {
//         totalProducts: 3,
//         totalStock: 328,
//         totalValue: 1640
//     },
//     Cleaning: {
//         totalProducts: 3,
//         totalStock: 105,
//         totalValue: 960
//     }
// }