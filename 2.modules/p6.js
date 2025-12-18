// dgrams => used for communication
// it works through UDP protocol (user defined protocol ipv4/ipv6 )

//listner function
const dgram = require(`dgram`)
const socket = dgram.createSocket("udp4")

//node event => on(name,handler)
socket.on("messsage", function (msg,err) {
    if(err) console.log(err)
        console.log(`message =`, msg.toString())
});

//socket listner
socket.bind(3400)

