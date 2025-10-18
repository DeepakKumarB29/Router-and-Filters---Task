import express from "express";

const bookRoutes = express.Router();

bookRoutes.get("/", (req, res) => {
  console.log("GET request received for /books");
  res.send("Here is the list of books!");
});

bookRoutes.post("/", (req, res) => {
  console.log("POST request data:", req.body);
  res.send("Book has been added!");
});

export default bookRoutes;
