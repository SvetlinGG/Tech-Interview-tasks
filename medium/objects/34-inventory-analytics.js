function getInventoryAnalytics(products) {

    let report = {
        mostExpensiveProduct: "",
        cheapestProduct: "",
        averagePrice: 0,
        availableProducts: 0,
        categoryWithMostStock: "",
        totalInventoryValue: 0
    };
    let expensive = Object.values(products).sort((a, b) => b.price - a.price)
    let stock = Object.values(products).sort((a, b) => b.quantity - a.quantity)

    report.totalInventoryValue = products.reduce((acc, p) => acc + (p.price * p.quantity), 0)
        report.mostExpensiveProduct = expensive[0].name
        report.cheapestProduct = expensive[expensive.length-1].name
        report.categoryWithMostStock = stock[0].category
    

    for ( let product of products){
        if ( product.quantity > 0){
            report.availableProducts += 1;
            report.totalInventoryValue += product.quantity
        }
        if ( product.price > 0){
            report.averagePrice += Math.ceil(product.price / products.length * 100 ) / 100
        }
        
        
        
    }
    
    console.log(report);
    

}
getInventoryAnalytics([
  { id: 1, name: "Shampoo", category: "Cosmetics", price: 8, quantity: 120 },
  { id: 2, name: "Detergent", category: "Cleaning", price: 12, quantity: 45 },
  { id: 3, name: "Soap", category: "Cosmetics", price: 3, quantity: 200 },
  { id: 4, name: "Dishwasher Gel", category: "Cleaning", price: 15, quantity: 0 },
  { id: 5, name: "Body Lotion", category: "Cosmetics", price: 10, quantity: 8 },
  { id: 6, name: "Floor Cleaner", category: "Cleaning", price: 7, quantity: 60 }
]);
// Изисквания
// 1. mostExpensiveProduct – продуктът с най-висока цена.
// 2. cheapestProduct – продуктът с най-ниска цена.
// 3. averagePrice – средната цена на всички продукти, закръглена до 2 знака.
// 4. availableProducts – брой продукти с количество над 0.
// 5. categoryWithMostStock – категорията с най-много налични бройки.
// 6. totalInventoryValue – общата стойност на склада.

// expected output:
// {
//     mostExpensiveProduct: "Dishwasher Gel",
//     cheapestProduct: "Soap",
//     averagePrice: 9.17,
//     availableProducts: 5,
//     categoryWithMostStock: "Cosmetics",
//     totalInventoryValue: 2886
// }