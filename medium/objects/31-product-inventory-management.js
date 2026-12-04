function getInventoryStats(products){

    let result = [];
    let productObj = {};

    for ( let product of products){
        if (!productObj[product.category]){
            productObj[product.category] = {
                category: product.category,
                totalProducts: 0,
                availableProducts: 0,
                outOfStock: 0,
                totalInventoryValue: 0
            }
        }
        if (product.category){
            productObj[product.category].totalProducts +=1;
            if (product.stock > 0){
                productObj[product.category].availableProducts +=1;
            }else{
                productObj[product.category].outOfStock +=1;
            }
             productObj[product.category].totalInventoryValue += (product.price * product.stock)
        }
    }

    result = Object.values(productObj);
    return result
    


}
getInventoryStats([
    { id: 1, name: "Laptop", category: "Electronics", price: 1200, stock: 5 },
    { id: 2, name: "Mouse", category: "Electronics", price: 25, stock: 0 },
    { id: 3, name: "Keyboard", category: "Electronics", price: 75, stock: 10 },
    { id: 4, name: "Desk", category: "Furniture", price: 300, stock: 3 },
    { id: 5, name: "Chair", category: "Furniture", price: 150, stock: 0 },
    { id: 6, name: "Monitor", category: "Electronics", price: 400, stock: 7 },
    { id: 7, name: "Shelf", category: "Furniture", price: 100, stock: 8 }
]);
 // basic rules :
//  За всяка категория трябва да изчислиш:
// 1. category – име на категорията.
// 2. totalProducts – общ брой продукти.
// 3. availableProducts – брой продукти със stock > 0.
// 4. outOfStock – брой продукти със stock === 0.
// 5. totalInventoryValue – общата стойност на наличността, изчислена като price * stock.

// expected output:
// [
//     {
//         category: "Electronics",
//         totalProducts: 4,
//         availableProducts: 3,
//         outOfStock: 1,
//         totalInventoryValue: 4500
//     },
//     {
//         category: "Furniture",
//         totalProducts: 3,
//         availableProducts: 2,
//         outOfStock: 1,
//         totalInventoryValue: 1700
//     }
// ]