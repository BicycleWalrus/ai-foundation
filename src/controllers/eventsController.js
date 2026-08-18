const eventStore = require("../store/eventStore");
const validateEvent = require("../validators/validateEvent");

function addEvent(req, res) {
  const { name, date, location, status } = req.body || {};
  const { isValid, missingFields } = validateEvent({ name, date, location, status });

  if (!isValid) {
    return res.status(400).json({
      error: "Invalid event",
      missingFields,
    });
  }

  const event = eventStore.addEvent({ name, date, location, status });
  res.status(201).json(event);
}

function listEvents(req, res) {
  res.status(200).json(eventStore.listEvents());
}

function getEvent(req, res) {
  const event = eventStore.getEventById(req.params.id);

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  res.status(200).json(event);
}

function updateEventStatus(req, res) {
  const { status } = req.body || {};

  if (!status) {
    return res.status(400).json({
      error: "Invalid update",
      missingFields: ["status"],
    });
  }

  const event = eventStore.updateStatus(req.params.id, status);

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  res.status(200).json(event);
}

function deleteEvent(req, res) {
  eventStore.removeEvent(req.params.id);
  res.status(204).send();
}

module.exports = {
  addEvent,
  listEvents,
  getEvent,
  updateEventStatus,
  deleteEvent,
};
