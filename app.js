import express from "express";
import employeesRouter from "./routes/employeesRouter.js";

const app = express();

app.use(express.json());

app.get("/", (request, response) => {
  response.send("Hey there employees!");
});

app.use("/employees", employeesRouter);

app.use((err, req, res, next) => {
  res.status(500).send("Oh no! Something went wrong :(");
});

export default app;