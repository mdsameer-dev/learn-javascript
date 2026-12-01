// Arrow Function
// this - A keyword referring to the current execution context object.

const user = {
    userName: "Mohd Saffan",
    price: 1200,
    age: 12, 

    welcomeMessage: function() {
        console.log(`${this.userName} , welcome to website.`);

        // console.log(this);
    }
}

// user.welcomeMessage() // Mohd Saffan , welcome to website.
// user.userName = "Mohd Zakwan"
// user.welcomeMessage() // Mohd Zakwan , welcome to website.

console.log(this);  // {}
// in node.js this refers to an empty object.
// the global object in the browser is the window object.


// function myName() {
//     const userName = "Tasdique"
//     console.log(this.userName);
// }

// myName()   // undefined
// this refers to the object that calls the function (depending on how the function is called)