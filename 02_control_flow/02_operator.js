// Operator
// >   -   greater than
// >=  -   greater than equal to
// <   -   less than
// <=  -   less than equal to
// ==  -   double equal
// !=  -   not equal to    3 != 2  // true
// === -   triple equal to
// !== -   strict inequality operator
// **  -   exponentiation
// &&  -   Logical AND
// ||  -   Logical OR
// !   -   Logical NOT
// >>  -   right shift
// >>  -   left shit


const userLoggedIn = true
const debitCard = true
const feePaid = true
const uniform = true
const idCard = false

if (userLoggedIn && debitCard && feePaid) {
    console.log("User successfully loged in.");
}
// User successfully loged in.

if (userLoggedIn && debitCard && feePaid && uniform || idCard) {
    console.log("User successfully loged in.");
}
// User successfully loged in.