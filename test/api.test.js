const assert = require("node:assert/strict");
const { test, before, after } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");
const request = require("supertest");
const app = require("../src/app");

const DATA_FILE = path.join(__dirname, "..", "data", "events.json");
const BACKUP_FILE = `${DATA_FILE}.bak`;
const SERVER_URL = "http://localhost:2224";
const NONEXISTENT_ID = 999999;

function newEvent(overrides = {}) {
  return {
    name: "Launch",
    date: "2026-09-01",
    location: "HQ",
    status: "scheduled",
    ...overrides,
  };
}

// Protect any pre-existing data/events.json for the duration of the run.
before(() => {
  if (fs.existsSync(DATA_FILE)) {
    fs.renameSync(DATA_FILE, BACKUP_FILE);
  }
});

after(() => {
  if (fs.existsSync(BACKUP_FILE)) {
    fs.renameSync(BACKUP_FILE, DATA_FILE);
  } else if (fs.existsSync(DATA_FILE)) {
    fs.unlinkSync(DATA_FILE);
  }
});

// --- Health (AC-003, AC-004) ---

test("GET /health returns a successful, running-status response", async () => {
  const res = await request(app).get("/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
});

// --- Create event (AC-005, AC-009) ---

test("POST /events with all required fields creates the event and assigns an id", async () => {
  const payload = newEvent();
  const res = await request(app).post("/events").send(payload);

  assert.equal(res.status, 201);
  assert.equal(typeof res.body.id, "number");
  assert.equal(res.body.name, payload.name);
  assert.equal(res.body.date, payload.date);
  assert.equal(res.body.location, payload.location);
  assert.equal(res.body.status, payload.status);
});

// --- Create event validation (AC-006) ---

for (const field of ["name", "date", "location", "status"]) {
  test(`POST /events without ${field} is rejected`, async () => {
    const payload = newEvent();
    delete payload[field];

    const res = await request(app).post("/events").send(payload);

    assert.equal(res.status, 400);
  });
}

// --- List events (AC-007, AC-010) ---

test("GET /events returns previously created events with unique ids", async () => {
  const first = await request(app).post("/events").send(newEvent({ name: "Launch" }));
  const second = await request(app).post("/events").send(newEvent({ name: "Retro" }));

  const res = await request(app).get("/events");

  assert.equal(res.status, 200);
  assert.notEqual(first.body.id, second.body.id);

  const ids = res.body.map((event) => event.id);
  assert.ok(ids.includes(first.body.id));
  assert.ok(ids.includes(second.body.id));
});

// --- Get event by id (AC-011, AC-012) ---

test("GET /events/:id returns the matching event", async () => {
  const created = await request(app).post("/events").send(newEvent());

  const res = await request(app).get(`/events/${created.body.id}`);

  assert.equal(res.status, 200);
  assert.deepEqual(res.body, created.body);
});

test("GET /events/:id for an unknown id returns 404", async () => {
  const res = await request(app).get(`/events/${NONEXISTENT_ID}`);
  assert.equal(res.status, 404);
});

// --- Update event status (AC-013, AC-014, AC-015) ---

test("PATCH /events/:id updates the status and is reflected on later reads", async () => {
  const created = await request(app).post("/events").send(newEvent({ status: "scheduled" }));

  const patchRes = await request(app)
    .patch(`/events/${created.body.id}`)
    .send({ status: "cancelled" });
  assert.equal(patchRes.status, 200);
  assert.equal(patchRes.body.status, "cancelled");

  const getRes = await request(app).get(`/events/${created.body.id}`);
  assert.equal(getRes.body.status, "cancelled");
});

test("PATCH /events/:id for an unknown id is rejected", async () => {
  const res = await request(app)
    .patch(`/events/${NONEXISTENT_ID}`)
    .send({ status: "cancelled" });
  assert.equal(res.status, 404);
});

test("PATCH /events/:id without a status is rejected", async () => {
  const created = await request(app).post("/events").send(newEvent({ status: "scheduled" }));

  const res = await request(app).patch(`/events/${created.body.id}`).send({});
  assert.equal(res.status, 400);

  const getRes = await request(app).get(`/events/${created.body.id}`);
  assert.equal(getRes.body.status, "scheduled");
});

// --- Delete event (AC-016, AC-017, AC-018) ---

test("DELETE /events/:id removes the event from the list and from single lookup", async () => {
  const created = await request(app).post("/events").send(newEvent());

  const deleteRes = await request(app).delete(`/events/${created.body.id}`);
  assert.equal(deleteRes.status, 204);

  const listRes = await request(app).get("/events");
  assert.ok(!listRes.body.some((event) => event.id === created.body.id));

  const getRes = await request(app).get(`/events/${created.body.id}`);
  assert.equal(getRes.status, 404);
});

test("DELETE /events/:id does not affect other events", async () => {
  const toDelete = await request(app).post("/events").send(newEvent({ name: "Delete me" }));
  const toKeep = await request(app).post("/events").send(newEvent({ name: "Keep me" }));

  await request(app).delete(`/events/${toDelete.body.id}`);

  const getRes = await request(app).get(`/events/${toKeep.body.id}`);
  assert.equal(getRes.status, 200);
  assert.deepEqual(getRes.body, toKeep.body);
});

// --- Persistence across restart (AC-008) ---

async function waitForServer(timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${SERVER_URL}/health`);
      if (res.status === 200) {
        return;
      }
    } catch {
      // Server socket not open yet; keep polling.
    }
    await delay(100);
  }

  throw new Error("Server did not become ready in time");
}

function stopServer(child) {
  return new Promise((resolve) => {
    child.once("exit", resolve);
    child.kill();
  });
}

test("events survive an application restart", async () => {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, "[]");

  const serverPath = path.join(__dirname, "..", "server.js");

  let child = spawn("node", [serverPath], { stdio: "ignore" });
  await waitForServer();

  const createRes = await fetch(`${SERVER_URL}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newEvent({ name: "Persisted" })),
  });
  const created = await createRes.json();

  await stopServer(child);

  child = spawn("node", [serverPath], { stdio: "ignore" });
  await waitForServer();

  const getRes = await fetch(`${SERVER_URL}/events/${created.id}`);
  const got = await getRes.json();

  await stopServer(child);

  assert.equal(getRes.status, 200);
  assert.deepEqual(got, created);
});
