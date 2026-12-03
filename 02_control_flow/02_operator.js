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
// ??  -   nullish coalescing operator (basically fallback)  (??): null, undefined
// ?   -   ternary operator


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


// falsey value
// false, "", 0, 0-, BigInt, 0n, null, undefined, NaN,

// truthy value
// "0", {}, [], 'false', " ", function () {},


const emptyArray = []
if (emptyArray.length === 0) {
    console.log("Array is empty");
}

const emptyObject = {}
if (Object.keys(emptyObject).length === 0) {
    console.log("Object is empty");   
}

let value;
value = 10 ?? 20        // let value = 10 ?? 20
console.log(value);     // 10

value = null ?? 20
console.log(value);     // 20

value = undefined ?? 30
console.log(value);     // 30

value = NaN ?? 40
console.log(value);     // NaN


// ternary operator
// condition ? true ? false

const creamPrice = 200
creamPrice > 150 ? console.log("greater than 150") : console.log("150 or less");

