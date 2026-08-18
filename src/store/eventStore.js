const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "..", "..", "data", "events.json");

function loadEvents() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

function saveEvents() {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(events, null, 2));
}

const events = loadEvents();
let nextId = events.reduce((max, event) => Math.max(max, event.id), 0) + 1;

function addEvent(event) {
  const newEvent = { id: nextId, ...event };
  nextId += 1;
  events.push(newEvent);
  saveEvents();
  return newEvent;
}

function listEvents() {
  return events;
}

function getEventById(id) {
  return events.find((event) => event.id === Number(id));
}

function updateStatus(id, status) {
  const event = getEventById(id);

  if (!event) {
    return null;
  }

  event.status = status;
  saveEvents();
  return event;
}

function removeEvent(id) {
  const index = events.findIndex((event) => event.id === Number(id));

  if (index === -1) {
    return false;
  }

  events.splice(index, 1);
  saveEvents();
  return true;
}

module.exports = {
  addEvent,
  listEvents,
  getEventById,
  updateStatus,
  removeEvent,
};
