const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("./views"));

app.use("/", require("./routes/index"));

app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
