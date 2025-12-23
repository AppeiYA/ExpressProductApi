const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res)=> {
    res.send("Welcome to Product API")
})

app.use("/products", require("./handler/product"))

app.use((_req, res)=>{
    res.status(404).send("Route not found")
})

module.exports = app;
