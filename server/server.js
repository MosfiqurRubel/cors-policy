const express = require("express");
const cors = require("cors");

const app = express();
app.use(
  cors({
    origin: "http://127.0.0.1:5500", // Allow requests from this origin
    methods: ["GET", "POST"], // Allow only GET and POST methods
  }),
);

app.get("/data", (req, res) => {
  res.json({
    name: "Mosfiqur Rahman",
    age: 25,
    profession: "Software Engineer",
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
