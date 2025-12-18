// sync file read

const fs = require('fs')
const data = fs.readFileSync("./test.txt")

console.log(`data = `,data) // ascii
console.log(`string = `, data.toString())