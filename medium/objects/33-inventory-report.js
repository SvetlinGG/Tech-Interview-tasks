function generateInventoryReport(products) {

    let report = {
        totalProducts: 0,
        totalStock: 0,
        totalValue: 0,
        outOfStock: [],
        lowStock: [],
        categories: {}
    };

    for (let product of products) {
        report.totalProducts += 1;
        report.totalStock += product.quantity;
        report.totalValue += product.price * product.quantity;

        if (product.quantity === 0) {
            report.outOfStock.push(product.name);
        } else if (product.quantity < 10) {
            report.lowStock.push(product.name);
        }

        if (!report.categories[product.category]) {
            report.categories[product.category] = 0;
        }
        report.categories[product.category] += product.quantity;
    }

    console.log(report);
}
console.log(generateInventoryReport([
  { id: 1, name: "Shampoo", category: "Cosmetics", price: 8, quantity: 120 },
  { id: 2, name: "Detergent", category: "Cleaning", price: 12, quantity: 45 },
  { id: 3, name: "Soap", category: "Cosmetics", price: 3, quantity: 200 },
  { id: 4, name: "Dishwasher Gel", category: "Cleaning", price: 15, quantity: 0 },
  { id: 5, name: "Body Lotion", category: "Cosmetics", price: 10, quantity: 8 },
  { id: 6, name: "Floor Cleaner", category: "Cleaning", price: 7, quantity: 60 }
]));

// basic rules:
// totalProducts – общ брой различни продукти.
// totalStock – общо количество на всички налични бройки.
// totalValue – общата стойност на склада (price * quantity).
// outOfStock – продукти с quantity === 0.
// lowStock – продукти с количество под 10, но над 0.
// categories – общо количество налични бройки по категории.

// expected output:
// {
//   totalProducts: 6,
//   totalStock: 433,
//   totalValue: 2886,
//   outOfStock: ["Dishwasher Gel"],
//   lowStock: ["Body Lotion"],
//   categories: {
//     Cosmetics: 328,
//     Cleaning: 105
//   }
// }