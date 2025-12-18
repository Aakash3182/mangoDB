const zlib = require('zlib')
const fs = require('fs')

let gzip = zlib.createUnzip()

let r = fs.createReadStream('new.gz')
let w = fs.createWriteStream('content.txt')

// exe
r.pipe(gzip).pipe(w)

console.log(`content unzipped`)