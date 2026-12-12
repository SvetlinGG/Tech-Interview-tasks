async function getUserData(){

    const url = "https://jsonplaceholder.typicode.com/users";

    let userData = {
        totalUsers: 0,
        cities: {},
        companies: {},
        usersByCity: {}
    }



    
    try {
        let response = await fetch(url);
        let data = await response.json();
        for ( let item of data){
            userData.totalUsers ++;
            let city = item.address.city;
            if (!userData.cities[city]){
                userData.cities[city] = 0;
            }
            userData.cities[city] += 1;

            if (!userData.companies[item.company.name] ){
                userData.companies[item.company.name] = 0;
            }
            userData.companies[item.company.name] += 1;

            if (!userData.usersByCity[city]){
                userData.usersByCity[city] = [];
            }
            userData.usersByCity[city].push(item.name);
        }
    } catch (error) {
        console.error("Something went wrong:", error);
        throw error;
    }
    return userData
    


}
getUserData();

// expected output:
// {
//     totalUsers: 10,
//     cities: {
//         "Gwenborough": 1,
//         "Wisokyburgh": 1
//         // ...
//     },
//     companies: {
//         "Romaguera-Crona": 1
//         // ...
//     },
//     usersByCity: {
//         "Gwenborough": ["Leanne Graham"]
//         // ...
//     }
// }