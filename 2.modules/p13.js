const fs = require('fs')
console.log('file read started')

// sync read and write
const first = fs.readFileSync("./first.txt")

console.log(`file data =`, first)
console.log(`file data =`, first.toString())