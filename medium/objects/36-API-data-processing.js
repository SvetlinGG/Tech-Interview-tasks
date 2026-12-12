async function getUserData(){

    const url = "https://jsonplaceholder.typicode.com/users";

    let userData = {
        totalUsers: 0,
        cities: {},
        companies: {},
        usersByCity: {}
    }



    
    try {
        let response = await fetch(url)
        let data = response.json()
    } catch (error) {
        new Error("something went wrong")
    }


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