function compareArrays(arr1, arr2) {
    if (arr1.length !== arr2.length) {
        return false;
    }
    return arr1.every((item, index) => item === arr2[index]);
}

function getUsersNamesInAgeRange(users, gender) {
    let filteredUsers = users.filter(user => user.gender === gender);
    let ages = filteredUsers.map(user => user.age)
    if (ages.length === 0) {
        return 0
    }
    let sum = ages.reduce((acc, age) => acc + age, 0);
    return sum / ages.length;
}
