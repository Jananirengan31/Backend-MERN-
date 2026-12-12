const express = require("express");
dotenv config()

const app = express();

app.get("/", (req, res) => {
    res.send("Express Server Running Successfully!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});