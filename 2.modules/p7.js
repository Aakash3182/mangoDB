// dgram sender

const dgram = require('dgram')
const socket = dgram.createSocket("udp4")

let msg = Buffer.from("Welcome to node js modules.")

socket.send(msg,3400,"localhost")

console.log(`data successfully sent, available in http://localhost:3400`)