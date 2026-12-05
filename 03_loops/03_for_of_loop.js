// for of loop

let myArr = ["saffan", "taiba", "zakwan", "ziyan", "ayesha"]
for (const num of myArr) {
    // console.log(num);
}

let myName = "MOHAMMAD SAFFAN"
for (const myNaam of myName) {
    // console.log(myNaam);
}


// for in loop
// object

const myObject = {
    js: "JavaScript",
    in: "India",
}

for (const key in myObject) {
    console.log(`${key} :- ${myObject[key]}`);
}

// array

let program = ["js", "java", "paython", "c++", "ruby"]

for (const key in program) {
    console.log(program[key]);
    
}