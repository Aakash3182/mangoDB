// event emitter

const EventEmitter = require('events')

// instance
let x = new EventEmitter()

//declaration of event 
//ref.on(name,callback_method)
x.on("product", function(a,b) {
    console.log(`product=`, a * b)
});

x.on("print", (name,email) => {
    console.log(`name is ${name} and email is ${email}`)
} )
//event call
// ref.emit(name,params)
x.emit("product", 12,14)
x.emit("print", "john", "john@gmail.com")


// Task 1
/* 
    1. create an event method to calculate the area of circle
*/