const express = require('express')

// ref to express
const app = express()

//get
app.get('/api/product/all', function(req,res){
    res.json({msg: "read all product"})
})

//default path
app.all('*',function(req,res){
    res.json({msg: "requested path not found"})
})

//server listen
app.listen(PORT,function(){
    console.log(`server is running @ hhtp://localhost:${PORT}`)
})

/*
    app.request(route.controller)
    app.get(route,controller) -> read - http get request
    app.post(route,controller) -> write - http post request
    app.put(route,controller) -> update(all) -http put request
    app.patch(route,controller) -> update(single) - http patch request
    app.delete(route,controller) -> delete(single) - http delete request

    app.using(route, path)

    app.set() -> middleware or setttings

    app.all(route,controller) -> to handle default route path

    app.listener(port,callback) -> http server listener
*/