import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Service 1 👋");
});
app.get("/service1", (req, res) => res.send("Hello from Service 1 👋"));

app.listen(3000, () => console.log("Service 1 running on port 3000"));
