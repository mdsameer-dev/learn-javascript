// for loop
// a loop is a programming structure that executes a block of code repeatedly until a specified condition becomes false.
// iteration - one complete execution of the loop body is called an iteration.

// for (initialization; condition; update) {
//     // code to execute
// }

// initialization	 let i = 1
// condition	     i <= 5
// update	         i++

// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }
// The loop runs while the condition is true and stops when it becomes false.
// initialization happens only once and the condition is checked before each iteration.

for (let i = 0; i <= 10; i++) {
    const element = i;
    console.log(element);
}

// even number

for (let i = 2; i <= 100; i+= 2) {
    console.log(i);
}

// odd number

for (let i = 1; i < 100; i+=2) {
    console.log(i);
}