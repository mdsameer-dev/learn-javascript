// Function -	Instructions ka group
// Define - 	Function banana
// Call / Invoke -	 Function ko chalne ke liye bulana
// Execute -	Instructions ko perform karna
// Parameter -	Function banate waqt diya gaya variable
// Argument -	Function call karte waqt di gayi actual value
// Return - 	Function se result wapas dena
// Output - 	Program ka result
// Console -	Developer ke liye messages dekhne ki jagah
// Execution Context -   Code execute hone ka environment
// Call Stack - 	Functions ke execution ka order manage karna


// A function can execute without console.log().
// return does not automatically display a value.
// The caller can store or use the returned value.
// A returned value can also be ignored.
// A function without an explicit return statement returns undefined.


// Execution Context: The environment in which JavaScript executes code.
// Two important types:

// 1. Global Execution Context (GEC)
// - Created when JavaScript starts running a script.
// - Handles code at the global level.

// 2. Function Execution Context (FEC)
// - Created when a function is called.
// - Handles that function execution.
// - Manages its local variables and parameters.


// => Function Execution Flow:
// - Function is called.
// - Function Execution Context is created.
// - Function instructions execute.
// - Function finishes.
// - Its execution context is removed from the active call stack.

// Call Stack: A mechanism javascript uses to manage function calls and their execution order.
// It follows the LIFO rule.
// LIFO = Last In First Out.
// The last function added to the stack completes first.
// Nested Function Call: When one function calls another function.
// The inner function executes first. After it finishes, execution returns to the outer function.


function greet() {
    console.log("Hello Sameer");
}

greet();   // Function call
           // greet function ke andar jo instructions hain unhe execute karo
           // call = function ko excute karne ke liye bolna


function greet(name) {
    console.log("Hello " + name);
    console.log("How are you?");
}

function add(a, b) {
    return a + b;
}

function main() {
    greet("Sameer");
    const result = add(10, 20);
    console.log(result);
}

main();


// function – Keyword used to create a function.
// greet – Function name.
// name – (Parameter) a variable that receives input.

// console.log() – A built-in method used to print values in the developer console.
// "Hello " + name – Joins the text with the name.

// Defines a function named add.
// a and b are parameters.
// They receive input values.

// return sends a value back to the caller.
// a + b calculates the result.
// The function stops after executing return.

// function main()
// Defines another function named main.

// greet("Sameer");
// Calls the greet function.
// "Sameer" is an argument.
// An argument is the actual value passed to a function.
// The main function's code is the caller.

// const result = add(10, 20);
// Calls the add function.
// 10 and 20 are arguments.
// The function returns 30.
// result stores the returned value.

// console.log(result);
// Prints the value stored in result.
// Output: 30

// main();
// Calls the main function.
// JavaScript starts executing its instructions.