/* 
    read - sync , async
    write
    append
    delete
*/
//async read
const fs  = require('fs')

fs.readFile("./text.txt", function(err,data) {
    if(err) throw err
    console.log(`data = `,data) // ascii
    console.log(`string = `, data.toString())
})