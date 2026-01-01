// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const sequelize = require("./lib/database-config");
const PORT = process.env.PORT || 2020;
const { User, List } = require("./model");

const linkdedinController = require("./controller/linkedin");
const shardController = require("./controller/shard");
const arkController = require("./controller/ark");

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// Allow all origins
app.use(cors());
// Sync the model with the database
(async () => {
  try {
    await sequelize.authenticate(); // Test the connection
    console.log("Connection has been established successfully.");

    // Define your models
    // await User.sync({ force: true }); // This will drop the existing table and recreate it
    // await List.sync({ force: true }); // This will drop the existing table and recreate it
    // console.log("table synced");
  } catch (error) {
    console.error("Error syncing database:", error);
  }
})();

app.use("/linkedin", linkdedinController);
app.use("/shard", shardController);
app.use("/ark", arkController);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
