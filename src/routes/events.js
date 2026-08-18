const express = require("express");
const eventsController = require("../controllers/eventsController");

const router = express.Router();

router.post("/events", eventsController.addEvent);
router.get("/events", eventsController.listEvents);
router.get("/events/:id", eventsController.getEvent);
router.patch("/events/:id", eventsController.updateEventStatus);
router.delete("/events/:id", eventsController.deleteEvent);

module.exports = router;
