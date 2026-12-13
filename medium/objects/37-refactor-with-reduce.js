async function getUserData() {
    const url = "https://jsonplaceholder.typicode.com/users";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        const userData = data.reduce((acc, item) => {

            // 1. Count users
            acc.totalUsers ++;

            // 2. Group by city
            const city = item.address.city;
            if (!acc.cities[city]){
                acc.cities[city] = 0;
            }
            acc.cities[city] += 1;

            // 3. Group by company
            if (!acc.companies[item.company.name] ){
                acc.companies[item.company.name] = 0;
            }
            acc.companies[item.company.name] += 1;

            // 4. Group names by city
            if (!acc.usersByCity[city]){
                acc.usersByCity[city] = [];
            }
            acc.usersByCity[city].push(item.name);

            return acc;
            

        }, {
            totalUsers: 0,
            cities: {},
            companies: {},
            usersByCity: {}
        });

        console.log(userData);
        

    } catch (error) {
        console.error(error);
        throw error;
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