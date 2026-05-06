import express from "express";
import userRoute from "./routes/user.route.js";
import produkRoute from "./routes/produk.route.js";
import transaksiRoute from "./routes/transaksi.route.js";

const app = express();

app.use(express.json());

// ROUTE UTAMA 🔥
app.use("/user", userRoute);
app.use("/produk", produkRoute); // ✅ sudah diperbaiki
app.use("/transaksi", transaksiRoute);

// test default
app.get("/", (req, res) => {
  res.send("HelloWorld!");
});

app.listen(3000, () => {
  console.log("server started");
});
