function areEqual( left, right){
    if ( left == right ) return true;
    return false
}

const userA = {
    name: 'jon',
    age: 25
}

const userB = {
    name: 'jon',
    age: 25
}

console.log(`result: ${areEqual(userA, userB)}`);
