// encrypt the data
const crypto = require('crypto')

const hash = crypto.createHash('sha256') // sha - secure hash algorithm

let inp = "welcome to crypto module"

let data = hash.update(inp).digest("hex") // hex, bade64, base64url, binary

console.log(`encrypted data =`, data)