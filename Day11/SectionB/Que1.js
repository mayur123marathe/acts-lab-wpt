const http = require("http")
const fs = require("fs")

var server = http.createServer(function(req,res){
    if(req.url == '/data'){
        console.log("data")
        res.write("this is data")
        res.end();

    }else if(req.url == '/profile'){
        res.write("this is profile")
        res.end()
    }
    else{
        res.write("ohhooo")
        res.end()
    }
})

server.listen(3000,()=> console.log("server is running"))