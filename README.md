# Event API

A small Express-based API for keeping track of events.

## What it does

The Event API maintains a simple list of events. For each event, it manages:

- **Name** — what the event is called
- **Date** — when it happens
- **Location** — where it happens
- **Status** — its current state (e.g. scheduled, cancelled, completed)

## Who it's for

Intended for small projects, internal tools, or prototypes that need a lightweight way to track a list of events without the overhead of a full-featured event management system.

## Project status

This is an intentionally minimal first version. It covers only the core event information above — no routes, authentication, or advanced features are designed yet. The API is expected to grow incrementally as new requirements come up.

Planned future functionality that is not yet part of this version is tracked in [TODO.md](./TODO.md).

## Running the API

Install dependencies and start the server:

```
npm install
npm start
```

The server listens on `0.0.0.0:2224`. Confirm it's up:

```
curl http://localhost:2224/health
```

## Dashboard

With the server running, open <http://localhost:2224/> in a browser. The dashboard is served as static files from `public/` and talks to the API described below over HTTP — it uses the same routes and request/response formats, and requires no API changes.

From the dashboard you can:

- **Add an event** — fill in name, date, location, and status, then submit. The list refreshes without a page reload and the form clears.
- **Change an event's status** — pick a new status from the dropdown in that event's row.
- **Delete an event** — use the Delete button in that event's row.
- **Search by name** — type in the search field to narrow the list (case-insensitive); clear it to restore the full list.
- **Filter by status** — tick one or more of scheduled / cancelled / completed; untick all to restore the full list.
- **Sort by date** — choose earliest-first or latest-first.

Search, filter, and sort apply together and operate on the events already loaded, so refining the list does not re-query the API.

## Manual testing

The dashboard behavior above corresponds to AC-019 through AC-044 in [ACCEPTANCE_CRITERIA.md](./ACCEPTANCE_CRITERIA.md) and is verified in the browser. The commands below exercise the API against the remaining criteria.

```
# Create two events
curl -s -X POST http://localhost:2224/events -H "Content-Type: application/json" \
  -d '{"name":"Launch","date":"2026-09-01","location":"HQ","status":"scheduled"}'
curl -s -X POST http://localhost:2224/events -H "Content-Type: application/json" \
  -d '{"name":"Retro","date":"2026-09-15","location":"Remote","status":"scheduled"}'

# List all events
curl -s http://localhost:2224/events

# Get a single event (replace ID with an id returned above)
curl -s http://localhost:2224/events/ID

# Update an event's status
curl -s -X PATCH http://localhost:2224/events/ID -H "Content-Type: application/json" -d '{"status":"cancelled"}'

# Remove an event
curl -s -X DELETE http://localhost:2224/events/ID

# Restart the server (Ctrl+C, then npm start again), then confirm
# any events you did not delete are still present
curl -s http://localhost:2224/events
```

Error handling can be checked the same way: omit a required field on create, request/update/delete an id that doesn't exist, or omit `status` on an update, and compare the response against the matching criterion in ACCEPTANCE_CRITERIA.md.
