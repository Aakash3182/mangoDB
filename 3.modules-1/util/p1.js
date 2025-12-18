const util = require('util')

let mytemplate = `Hi %s, welcome to the &s and duration is &d months.`;

let u1 = util.format(mytemplate, "Ram", "Node Js", 1.5);
let u2 = util.format(mytemplate, "John", "react Js", 1.2);

console.log(`u1 = `, u1)
console.log(`u2 = `, u2)