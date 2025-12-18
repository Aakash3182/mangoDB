// hmac = hash based message authentication code

const crypto = require('crypto')

let hash = crypto.createHmac('sha256', "test123")

let inp = "welcome to nodejs"

let res = hash.update(inp).digest("base64")

console.log(`output =`, res)