const zlib = require('zlib')
const fs = require('fs')

//zlib => zip and unzipping the content
let gzip = zlib.createGzip()

//reading content from test.txt
let r = fs.createReadStream("test.txt")

//writing and zipping content in gz file
let w = fs.createWriteStream("new.gz")

//execution
r.pipe(gzip).pipe(w)

console.log(`zip process completed`)