const express = require("express");
const path = require("path");

const app = express();

// Form Data Read Karne Ke Liye
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Form Submit
app.post("/submit", (req, res) => {

    console.log(req.body);

    res.render("result", {
        name: req.body.name,
        age: req.body.age
    });

});

app.listen(3000, () => {
    console.log("Server Started");
});