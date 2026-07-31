const express = require("express");
const path = require("path");

const app = express();

const users = [];

// Form Data Read Karne Ke Liye
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Form Submit
app.post("/submit", (req, res) => {

    const { name, email, phone, age, password, gender } = req.body;

    if (!name || !email || !phone || !age || !password || !gender) {
        return res.send("All fields are required.");
    }

    if (phone.length !== 10) {
        return res.send("Phone number must be 10 digits.");
    }

    if (age < 18) {
        return res.send("Age must be 18 or above.");
    }

    if (password.length < 6) {
        return res.send("Password must be at least 6 characters.");
    }

    users.push({
        name,
        email,
        phone,
        age,
        gender
    });

    console.log(users);

    res.render("result", {
        name,
        age,
        email,
        phone,
        gender
    });

});

app.listen(3000, () => {
    console.log("Server Started");
});