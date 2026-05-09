const express = require("express");
const cors = require("cors");
const notificationRoutes = require("./routes/notificationRoutes");


const Log = require("../logging_middleware/logger");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/notifications", notificationRoutes);

app.get("/", async (req, res) => {

  await Log(
    "backend",
    "info",
    "route",
    "Root API endpoint called"
  );

  res.json({
    success: true,
    message: "Backend running successfully"
  });
});

const PORT = 5000;

app.listen(PORT, async () => {

  console.log(`Server running on port ${PORT}`);

  await Log(
    "backend",
    "info",
    "service",
    "Backend server started successfully"
  );
});