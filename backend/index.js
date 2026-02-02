const express = require("express")
const app = express();

app.get("/home", function(req, res){
    res.send("<p>This is NFSL test route</p>")
});

app.listen(3000, function(){
    console.log("Server is listening on Port 3000");
})