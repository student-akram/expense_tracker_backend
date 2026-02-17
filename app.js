const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const expenseRoutes = require("./routes/expenseRoutes");
app.use("/expenses", expenseRoutes);

sequelize.sync().then(()=>{
  console.log("DB synced");
  app.listen(3000,()=>console.log("Server running"));
});
