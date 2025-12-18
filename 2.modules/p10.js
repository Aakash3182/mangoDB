// http server

const http = require('http')
const port = 4000

http.createServer(function (req,res) {
    // req -> incoming data , res -> outgoing response
    res.writeHead(200, {"content-type": "text/html"})
    res.end(`
        <div>
        <h1>Welcome to node Js Http Server</h1>
        <p>This is our first statement</p>
        </div>`);
})
.listen(port,() => {
    console.log(`server is running @ http://localhost:${port}`)
});