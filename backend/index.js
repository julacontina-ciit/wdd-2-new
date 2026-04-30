import express from "express";

const app = express();

app.listen(3000, () => {
  console.log("Hello from Express.");
});

//endpoints
//get method
//http://localhost:3000/welcome
app.get("/welcome", async (req, res) => {
  //"handshake from express"
  res.status(200).json({
    message: "Handshake from express.",
  });
});
