const Log = require("../../logging_middleware/logger");

const express = require("express");

const router = express.Router();

const notifications = [];

router.get("/", async (req, res) => {

  await Log(
    "backend",
    "info",
    "route",
    "Fetched all notifications"
  );

  res.json(notifications);

});

router.post("/", async (req, res) => {

  await Log(
    "backend",
    "info",
    "controller",
    "New notification added"
  );

  const notification = {
    id: Date.now(),
    ...req.body
  };

  notifications.push(notification);

  res.status(201).json({
    message: "Notification added",
    notification
  });

});

router.delete("/:id", async (req, res) => {

  await Log(
    "backend",
    "warn",
    "controller",
    "Notification delete requested"
  );

  const id = Number(req.params.id);

  const index = notifications.findIndex(
    n => n.id === id
  );

  if (index === -1) {

    await Log(
      "backend",
      "error",
      "handler",
      "Notification not found"
    );

    return res.status(404).json({
      message: "Notification not found"
    });

  }

  notifications.splice(index, 1);

  res.json({
    message: "Notification deleted"
  });

});

module.exports = router;