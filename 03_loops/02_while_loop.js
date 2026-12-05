// While Loop
// a while loop executes code as long as the condition remains true.

// initialization;

// while (condition) {
//     // loop body
//     update;
// }


// let i = 1;
// while (i <= 5) {
//     console.log("Hello");
//     i++;
// }

// if you forget to update the variable in a while loop it can cause an infinite loop.

let index = 0
while (index <= 25) {
    // console.log(`value of index is: ${index}`);
    index += 2
}

let myArray = ["sameer", "zakaria", "shahbaz", "tasdique", "sabiuddin", "hassan"]

let myArr = 0
while (myArr < myArray.length) {
    console.log(`value of myArr is ${myArray[myArr]}`);
    // console.log(`{myArray[myArr]}`);
    // console.log(myArray[myArr])
    myArr = myArr + 1
}

let score = 1
do {
    console.log(score);
    score++
} while (score <= 10)

let score1 = 11 
do {
    console.log(score1);   // 11
    score1++
} while (score1 <= 10)     // 11
