const express = require("express")

const app = express() // express ko call kiya and server instance create ho gya

// Program server in such a way that if user request then you give hello world.
app.get('/',(req, res)=>{ // slash pr user request karega toh response hello world mil jayega.
    res.send("Hello world") // fat arrow function
})

app.get('/about',(req, res)=>{ // slash about pr user request karega toh response This is about page milega.
    res.send("This is about page")
})

app.get('/home',(req, res)=>{ 
    res.send("This is home page")
})

app.get('/contact',(req, res)=>{ 
    res.send("This is contact page")
})

app.listen(3000) // server start karna

// Deploy server