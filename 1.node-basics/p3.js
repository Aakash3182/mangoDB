//function

// function definition (local function)
function product(a,b) {
    return a * b
}

// function expression - arrow function
const sum = (a,b) => {
    console.log(`sum =`, a + b)
}

// function expression - local function
const diff = function (a,b){
    console.log(`diff =`, a - b)
}

let out1 = product(12,2)
console.log(`product =` , out1)

sum(20,27)
diff(40,20)