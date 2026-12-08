// forEach loop
// forEach loop syntax               // coding.forEach( function() { ... } )
// arrow forEach function syntax     // coding.forEach( () => { ... } )

const coding = ["html", "css", "js", "py", "ruby", "cpp"]

coding.forEach( function(codingLang){
    // console.log(codingLang);
})


// arrow function

coding.forEach((item) => {
    console.log(item);
})