//async write

const fs = require('fs')
const data = "All file system operation have asynchronous,callback and promise based forms and accessible using both commas syntax and ess6 modules. /n second line content."

fs.writeFile("./write2.txt", data)
console.log(`file write completed`)