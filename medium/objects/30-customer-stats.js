function getCustomerStats(orders){

    let result = [];
    let customerObj = {};

    for ( let order of orders){
        
        if (!customerObj[order.customer]){
            customerObj[order.customer] = {
                customer: order.customer,
                totalOrders: 0,
                completedOrders: 0,
                totalSpent: 0
            }
        }
        if (order.customer){
            customerObj[order.customer].totalOrders += 1
        }
        if ( order.status === "completed"){
            customerObj[order.customer].completedOrders += 1
            customerObj[order.customer].totalSpent += order.amount
        }
    }

    result = Object.values(customerObj)
    return result
    


}
getCustomerStats([
  { id: 1, customer: "Peter", amount: 120, status: "completed" },
  { id: 2, customer: "Maria", amount: 80, status: "pending" },
  { id: 3, customer: "Peter", amount: 200, status: "completed" },
  { id: 4, customer: "John", amount: 150, status: "cancelled" },
  { id: 5, customer: "Maria", amount: 300, status: "completed" },
  { id: 6, customer: "Peter", amount: 50, status: "pending" },
  { id: 7, customer: "John", amount: 250, status: "completed" },
  { id: 8, customer: "Maria", amount: 100, status: "completed" }
]);

// basic rules:
// За всеки клиент трябва да изчислиш:
// 1. customer – име на клиента.
// 2. totalOrders – общ брой поръчки.
// 3. completedOrders – брой завършени поръчки.
// 4. totalSpent – обща стойност само на завършените поръчки.

// expected output:
// [
//   {
//     customer: "Peter",
//     totalOrders: 3,
//     completedOrders: 2,
//     totalSpent: 320
//   },
//   {
//     customer: "Maria",
//     totalOrders: 3,
//     completedOrders: 2,
//     totalSpent: 400
//   },
//   {
//     customer: "John",
//     totalOrders: 2,
//     completedOrders: 1,
//     totalSpent: 250
//   }
// ]