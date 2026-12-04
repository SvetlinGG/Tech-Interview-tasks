function getActiveUsers(users){

    let result = [];
    let userObj = {};
    

    for ( let user of users){
        if (!userObj[user.name]){
            userObj[user.name] = {
                name: '',
                age: '',
                score: ''
            }
        }
        if (user.active === true && user.age >= 25){
            userObj[user.name].name = user.name;
            userObj[user.name].age = user.age;
            userObj[user.name].score = user.score;
            }
        
    }

    result = Object.values(userObj).sort((a,b) => b.score - a.score);
    console.log(result);
    console.log(result[0]);
    console.log(result[1]);
    console.log(result[2]);
    console.log(result[3]);
    

}
getActiveUsers([
    { id: 1, name: "Peter", age: 28, active: true, score: 85 },
    { id: 2, name: "Maria", age: 22, active: false, score: 92 },
    { id: 3, name: "John", age: 35, active: true, score: 70 },
    { id: 4, name: "Anna", age: 19, active: true, score: 95 },
    { id: 5, name: "George", age: 42, active: false, score: 60 },
    { id: 6, name: "Sophie", age: 31, active: true, score: 88 },
    { id: 7, name: "David", age: 25, active: true, score: 78 }
])
// basic rules:
// Избира само активните потребители (active === true).
// Оставя само тези, които са на възраст 25 или повече години.
// Сортира резултата по score в низходящ ред.
// Връща нов масив, съдържащ само:
// - name
// - age
// - score

// expected output:
// [
//     { name: "Sophie", age: 31, score: 88 },
//     { name: "Peter", age: 28, score: 85 },
//     { name: "David", age: 25, score: 78 },
//     { name: "John", age: 35, score: 70 }
// ]