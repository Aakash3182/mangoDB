const fs = require('fs')

const data = "Welcome to node js file \n this is second line data"

fs.writeFileSync("./result.txt", data, { flag: 'a' })

console.log(`file write complete`)