const express = require("express");
const professoresRouter = require("./routes/professor");

const app = express();
const port = 3000;

app.use(express.json());

app.use("/professores", professoresRouter);

app.get("/", (req, res) => {
  res.json({ message: "Hello, World!" });
});

app.get("/ola", (req, res) => {
  const name = req.query.name;
  res.json({ message: "Hello, " + name + "!" });
});

app.get("/calcular-dobro/:numero", (req, res) => {
  const numero = parseFloat(req.params.numero);
  const dobro = numero * 2;
  res.json({ numero: numero, dobro: dobro });
});

app.post("/somar", (req, res) => {
  const a = req.body.num1;
  const b = req.body.num2;
  const soma = a + b;
  res.json({ num1: a, num2: b, soma: soma });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
