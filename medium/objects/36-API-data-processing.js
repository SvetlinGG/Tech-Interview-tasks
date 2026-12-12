async function getUserData(){

    const url = "https://jsonplaceholder.typicode.com/users";

    

    let response = await fetch(url)
    let data = response.json()
     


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