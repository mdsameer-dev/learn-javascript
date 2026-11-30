// Functions
// function syntax     //   function functionName () {}

// a function is a reusable block of code designed to perform a specific task when called.
// a function is a package that contains your code you can reuse that package anywhere and as many times as you want.
// nothing gets printed after return.



// console.log("S");
// console.log("A");
// console.log("M");
// console.log("E");         // - Lengthy Process
// console.log("E");
// console.log("R");


//                   Name    Parameter
//                     |     |       |
// function addTwoNum (number1, number2) {
//     console.log(num1 + num2);            // Function Defination
// }

// addTwoNum(10, 10)          // 20
//           |    |
//          Argument


function myName () {
    console.log("S");
    console.log("A");
    console.log("M");
    console.log("E");        // - Function Defination
    console.log("E");
    console.log("R");
}

myName()         //  function execute   // print all console value.

// whenever i want to call the function i just need to write myName.
// myName        // function reference
// myName()      // function execute


// add two numbers in functions.

function addTwoNum (num1, num2) {
    console.log(num1 + num2);
}
addTwoNum(10, 10)          // 20

// addTwoNum(10, "10")     // 1010
// addTwoNum(10 + 10)      // NaN
// addTwoNum()             // NaN
// addTwoNum(10, null)     // 10

function addNumber1 (number1, number2, number3) {
    console.log(number1 + number2 + number3);
}
const result1 = addNumber1 (20, 20, 10)    // 50
console.log(result1);                      // undefined

// printing a value using console.log(result) doesn't mean the function has returned that value.

// another way

function addNumber (number1, number2, number3) {
    let result = number1 + number2 + number3
    return result
    console.log("Md Sameer");     // never execute
}
const result = addNumber (20, 30, 50)
console.log(result);      // 100

// another way

function myInfo (saffan, zakwan, ziyan, taiba) {
    return saffan + zakwan + ziyan + taiba
}
let infoOut = myInfo (20, 30, 90, 60)
console.log(infoOut);

function user (user1, user2, user3) {
    let outPut = user1 + user2 + user3
    return outPut
}
let sam22 = user (20, 49, 49)
console.log(sam22);    // 118


// let sam22 = user (20 + 423 + 234)      //   + don't use
// console.log(sam22);        // NaN

let userName = "Sameer"
function logginUserMassage (userName) {
    return `${userName} just logged in`
}
console.log(logginUserMassage("Sameer"));


// shopping card

// rest operator syntax // ...

// function calculateCartPrice (num1) {
//     return num1
// }
// console.log(calculateCartPrice(200, 300, 400));    // 200



// function calculateCartPrice (...num1) {
//     return num1
// }
// console.log(calculateCartPrice(200, 300, 400));           // [ 200, 300, 400 ]



function calculateCartPrice (val1, val2, ...num1) {
    return num1
}
console.log(calculateCartPrice(200, 300, 400, 600, 800));    // [ 400, 600, 800 ]


// How to pass an object to a function.

const myUser = {
    userId: "saffan@75",
    userLastName: "Saffan",
    userAge: 20
}

function handleObject(anyObject) {
    console.log(`Username is ${anyObject.userLastName} user id ${anyObject.userId} & user age is ${anyObject.userAge}`);
}
handleObject(myUser) // Username is Saffan user id saffan@75 & user age is 20.

// another way

handleObject({
    userId: "mdzakwan",
    userLastName: "Zakwan",
    userAge: 10,
})
//Username is Zakwan user id mdzakwan & user age is 10


// How to pass an object to a array.

const myNewArray = [100, 300, 500, 700]
function returnThirdValue (getArray) {
    return getArray[2]
}

// console.log(returnThirdValue(myNewArray));

// console.log(returnThirdValue([100, 300, 500, 700,]));

