// forEach loop
// forEach loop syntax               // coding.forEach( function() { ... } )
// arrow forEach function syntax     // coding.forEach( () => { ... } )

const coding = ["html", "css", "js", "py", "ruby", "cpp"]

coding.forEach( function(codingLang){
    // console.log(codingLang);
})


// arrow function

coding.forEach((item) => {
    // console.log(item);
})

// provides the current element and its index from the array.

coding.forEach( (item, index, arr) => {
    // console.log(item, index, arr);
})

// Arrays of objects are commonly used with forEach() to access and process data especially data received from databases or api.

const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    },
]

myCoding.forEach( (item)=> {
    console.log(item.languageFileName);
})