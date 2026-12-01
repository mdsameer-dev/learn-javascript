// Arrow Function
// Arrow Function syntax // () => {}
// this - A keyword referring to the current execution context object.
// in node.js this refers to an empty object.
// the global object in the browser is the window object.
// Explicit - if you use {} you must write the return keyword.
// Implicit - if you use () you don't need to write the return keyword. (react.js)
// to return an object you must wrap it in ()


const user = {
    userName: "Mohd Saffan",
    price: 1200,
    age: 12, 

    welcomeMessage: function() {
        console.log(`${this.userName} , welcome to website.`);

        // console.log(this);
    }
}

// user.welcomeMessage()    // Mohd Saffan , welcome to website.
// user.userName = "Mohd Zakwan"
// user.welcomeMessage()    // Mohd Zakwan , welcome to website.

// console.log(this);       // {}
// in node.js this refers to an empty object.
// the global object in the browser is the window object.


// function myName() {
//     const userName = "Tasdique"
//     console.log(this.userName);
// }

// myName()   // undefined
// this refers to the object that calls the function (depending on how the function is called)

const myUser = () => {
    let username = "Shahbaz"
    console.log(this.username);
}
// myUser()  // undefined

// arrow function syntax      // () => {}
// variable arrow function    // const addTwo = () => {}


// const addTwo = (numb1, numb2) => {
//     return numb1 + numb2
// }
// console.log(addTwo(10, 10));  // 20

// Explicit - if you use {} you must write the return keyword.
// Implicit - if you use () you don't need to write the return keyword. (react.js)

// const addTwo = (numb1, numb2) => numb1 + numb2
// console.log(addTwo(10, 10));

// const addTwo = (numb1, numb2) => {username: "Zakariya"}
// console.log(addTwo(10, 10));  // undefined

// to return an object you must wrap it in ()

const addTwo = (numb1, numb2) => ({username: "Zakariya"})
console.log(addTwo(10, 10));  // { username: 'Zakariya'}

// const myArray = [1, 2, 3, 4, 5]
// myArray.forEach(function () {})

const myArray = [1, 2, 3, 4, 5]
myArray.forEach( () => {})