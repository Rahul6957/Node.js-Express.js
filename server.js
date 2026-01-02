var express = require('express');
var path = require('path');
var app = express();
var port = 9000;

// STATIC
app.use(express.static(path.join(__dirname, "public")));

// ROUTES
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.get("/hello", (req, res) => {
    var flower = [{"id":34,"Title":"Gerbera","unitprice":5}];
    res.send(flower);
});

app.get("api/Rahul", (req, res) => {
    var Info = [
        { "name": "RAHUL", "age": 22, "location": "chh.Sambhajinagar" }
    ];
    res.send(Info);
});

// API
var fruit = require('./Data/demo.json');
app.get("api/fruit", (req, res) => {
    res.json(fruit);
});

// START SERVER
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

