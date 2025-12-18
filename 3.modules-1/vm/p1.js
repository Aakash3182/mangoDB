const vm = require('vm')

let user = {
    name: "john",
    age :22,
    city:"bangalore"
}

console.log(`before =, user`)

vm.createContent(user); // virtual object
vm.runInContext(`name="Sam";age=4;city="Mangalore"`, user)

console.log(`after = `, user)