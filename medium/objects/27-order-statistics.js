function getOrderStatistics(orders) {

    let result = [];
    let orderObj = {};
    let orderStatus = {}

    for ( let order of orders) {

        if (!orderStatus[order.customer]){
            orderStatus[order.customer] = {};
        }

        if (!orderStatus[order.customer][order.status]){
            orderStatus[order.customer][order.status] = 0;
        }
        orderStatus[order.customer][order.status] ++;

        if (!orderObj[order.customer]){
            orderObj[order.customer] = {
                    customer: order.customer,
                    totalOrders: 0,
                    // completedOrders: 2,
                    // cancelledOrders: 0,
                    // totalSpent: 1000,
                    // mostPurchasedProduct: "Laptop"
            }
        }
        orderObj[order.customer].totalOrders += 1
    }
    result = Object.values(orderObj);
    console.log(result[0]);
    console.log(result[1]);
    console.log(result[2]);
    

}
getOrderStatistics([
    {
        id: 101,
       