// Arrow Function
// this - A keyword referring to the current execution context object.

const user = {
    userName: "Mohd Saffan",
    price: 1200,
    age: 12, 

    welcomeMessage: function() {
        console.log(`${this.userName} , welcome to website.`);
    }
}