const express = require("express");
const router = require("./router");
const app = express();

const connectToDb = require("./config/database");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectToDb();
router(app);
app.listen(5001, () => {
  console.log("5001");
});
