const http = require('http');

http.createServer(function(req,res){

    res.write("Hello Students");
    res.end();
}).listen(3000);
