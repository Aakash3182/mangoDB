const http = require('http')
const port= 4000
// templates
const server = http.createServer(function(req,res){
    console.log(`url address`, req.url)
})

server.listen(port, () => {
    console.log(`server is started @ http://localhost:${port}`)
})