require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

/* HOME ROUTE */
app.get("/", (req, res) => {
  res.send("Employee API Running ✅");
});

/* ROUTES */
app.use("/employees", employeeRoutes);

/* DB CONNECT */
mongoose.connect("mongodb://127.0.0.1:27017/employeedb")
.then(() => {
  console.log("✅ MongoDB Connected");

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
})
.catch(err => console.log(err));