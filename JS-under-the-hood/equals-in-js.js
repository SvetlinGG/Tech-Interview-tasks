function areEqual( left, right){
    if ( left == right ) return true;
    return false
}

let userA = {
    name: 'jon',
    age: 25
}

let userB = {
    name: 'jon',
    age: 25
}
//userA = userB

console.log(`result: ${areEqual(userA, userB)}`);
