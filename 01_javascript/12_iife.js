// IIFE = Immediately Invoked Function Expression
// IIFE is used to execute a function only once without calling it separately.
// IIFE syntax //   () ()
// IIFE helps prevent global scope pollution.
// IIFE executes but javascript doesn't know where the context end so we use ; to end it.

// function userName() {
//     console.log(`Data Base Connected`);
// }
// userName()

// (function userlogged() {
//     console.log(`Data Base Connected`);
    
// })()
// ()()

(function firstName() {
    console.log(`Mohammad`);
})(); // ;

// IIFE executes but javascript doesn't know where the context end so we use ; to end it.
// named iife
//         |
(function lastName() {
    console.log(`Sameer`);
})();

((myID) => {
    console.log(`You Logged In ${myID}`);
})("sam@98")