//async write

const fs = require('fs')
const data = "All file system operation have asynchronous,callback and promise based forms and accessible using both commas syntax and ess6 modules. /n second line content."

fs.writeFile("./write1.txt", data, function(err) {
    if(err) throw err;
    console.log(`async file write completed`)
});