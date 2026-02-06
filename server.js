require("dotenv").config();
const express = require("express");
const connectToDB = require("./database/db");

const authRoute = require("./routes/authRoute");
const productsRoute = require("./routes/productsRoute");
const cartRoute = require("./routes/cartRoute");

// const crypto = require("crypto");
// console.log(crypto.randomBytes(64).toString("hex"));

connectToDB();
const app = express();

app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/products", productsRoute);
app.use("/api/cart", cartRoute);

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log("server is running on port", port);
});
