function getUserData(){

    const url = "https://jsonplaceholder.typicode.com/users";

    fetch(url)
        .then(response => response.json())
        .then(data => console.log(data))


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