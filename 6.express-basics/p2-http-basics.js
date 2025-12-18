const http = require('http')

const server = http.createServer(function(req,res){
    /* 
    the function is controller
    req - used to accept the incoming data
    res - used to send the response
    */
   console.log(`method = ${req.method} and url is = ${req.url}`)
   // req.method -> http method
   // req.url -> url path
   res.end(JSON.stringify({ method : req.method, path: req.url}))
})

server.listen(4000, () => {
    console.log(`server is running @ http://localhost:4000`)
})