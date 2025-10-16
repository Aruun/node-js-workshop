var express = require('express');

app = express();

app.get('/', function(req, res){
    res.send('Hello World!');
});

app.get('/hello', function(req, res){
    const id = req.query.id;
    res.send('Hello Roll No! '+ id);
});

// app.get('/hello', function(req, res){
//     res.send('Hello Students');
// });

app.get('/hello/:id', function(req, res){
    const id = req.params.id;
    res.send('Hello Roll No! '+ id);
});





app.listen(3000);