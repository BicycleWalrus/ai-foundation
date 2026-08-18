# TODO — Planned Future Functionality

This file lists possible future additions to the Event API. Items marked **Promoted** below have been carried into REQUIREMENTS.md, USER_STORIES.md, and ACCEPTANCE_CRITERIA.md as active scope; promotion means the requirement is now defined, not that it has been implemented in code. Items marked **Completed** have also been implemented and verified against their Acceptance Criteria. See REQUIREMENTS.md, USER_STORIES.md, and ACCEPTANCE_CRITERIA.md for current requirements, and the codebase for current implementation status. Unmarked items remain proposals only, outside current scope.

## Currently implemented (for reference, not part of this list)

- Server responds to HTTP requests (REQ-001)
- Health check endpoint (REQ-002)
- Add an event with name, date, location, status (REQ-003)
- Retrieve the full list of events (REQ-004)
- Assign a unique identifier to each event (REQ-005)
- Retrieve a single event by its identifier (REQ-006)
- Update an existing event's status by its identifier (REQ-007)
- Remove an existing event by its identifier (REQ-008)
- Retain events across application restarts (REQ-009)
- Frontend dashboard consuming the existing API (REQ-010 through REQ-015)
- Dashboard create, status-update, and delete controls (REQ-016, REQ-017, REQ-018)
- Dashboard search, status filter, and date sort (REQ-019, REQ-020, REQ-021)

## Proposed future features

### TODO-001: Assign a unique identifier to each event
**Status:** Completed — implemented and verified against REQ-005, US-005.

Events currently have no identifier, so nothing distinguishes one event from another once added. A unique ID would be a small addition that unlocks referencing a specific event later.
**Related:** REQ-003, US-003

### TODO-002: Retrieve a single event by its identifier
**Status:** Completed — implemented and verified against REQ-006, US-006.

Callers can currently only fetch the entire list (REQ-004). Being able to fetch one event would be useful once events have identifiers (see TODO-001).
**Related:** REQ-004, US-004

### TODO-003: Update an event's status
**Status:** Completed — implemented and verified against REQ-007, US-007.

An event's status (e.g. scheduled, cancelled, completed) is captured on creation but can't currently be changed. Since status is meant to reflect a changing state, being able to update it would make the data meaningfully useful over an event's lifecycle.
**Related:** REQ-003, US-003

### TODO-004: Remove an event from the list
**Status:** Completed — implemented and verified against REQ-008, US-008.

There's currently no way to remove an event once added. Being able to delete stale or cancelled events would keep the in-memory list relevant to what an organizer actually needs to track.
**Related:** REQ-004, US-004

### TODO-005: Persist events across restarts
**Status:** Completed — implemented and verified against REQ-009, US-009. AC-008 has been updated accordingly.

Events currently exist only in memory and are lost on restart (AC-008, by design for this version). If the API needs to retain events longer-term, this would be revisited — and AC-008 would need to be explicitly updated before this is implemented.
**Related:** AC-008

### TODO-006: Build a lightweight frontend that consumes the existing API
**Status:** Completed — implemented and verified against REQ-010, US-010, AC-019.

Add a simple frontend that talks to the existing Event API over HTTP, using the routes that already exist (`/health`, and `/events` for create, list, get-one, update-status, and delete). This does not require or imply any change to the current API contract.
**Related:** REQ-001 through REQ-009

### TODO-007: Represent API resources using the approved frontend data model
**Status:** Completed — implemented and verified against REQ-011, US-011, AC-020.

On the frontend, model an event as a single flat shape — `id`, `name`, `date`, `location`, `status` — mapped directly from the API's event object with no additional or derived fields. This is the frontend data model discussed and approved separately from this file; it does not change what the API returns.
**Related:** TODO-006

### TODO-008: Display the primary resource data in a simple dashboard
**Status:** Completed — implemented and verified against REQ-012, US-012, AC-021.

Show the list of events (name, date, location, status) retrieved from `GET /events` in a simple dashboard view. Keep the display minimal — no filtering, sorting, search, or pagination unless separately promoted later.
**Related:** TODO-006, TODO-007

### TODO-009: Provide a loading state while data is being retrieved
**Status:** Completed — implemented and verified against REQ-013, US-013, AC-022, AC-023.

While the initial request for event data is in flight, show a lightweight loading indicator so the dashboard is not blank or ambiguous before data arrives.
**Related:** TODO-008

### TODO-010: Provide an empty state when the API returns no resources
**Status:** Completed — implemented and verified against REQ-014, US-014, AC-024.

When `GET /events` returns an empty list, show a clear "no events" message rather than an empty or blank dashboard.
**Related:** TODO-008

### TODO-011: Provide an error state when the API request fails
**Status:** Completed — implemented and verified against REQ-015, US-015, AC-025, AC-026.

When a request to the API fails (e.g. network failure or a non-success response), show a clear error message rather than a blank or broken dashboard.
**Related:** TODO-008

### TODO-012: Add event management controls to the frontend dashboard
**Status:** Completed — implemented and verified against REQ-016, REQ-017, REQ-018, US-016, US-017, US-018, and AC-027 through AC-034.

Enable users to create, update, and delete events directly from the dashboard instead of requiring curl commands. Add a form to create new events and provide edit/delete buttons for each event in the table. This keeps users in the dashboard for full event lifecycle management without exposing the API CLI contract.
**Related:** TODO-006, TODO-008, REQ-003, REQ-007, REQ-008

### TODO-013: Add search and filter capability to the dashboard
**Status:** Completed — implemented and verified against REQ-019, REQ-020, US-019, US-020, and AC-035 through AC-040.

Allow users to search for events by name or filter by status (scheduled, cancelled, completed) to help organize and find events within a larger list. This provides basic discovery without requiring pagination or more complex filtering logic.
**Related:** TODO-008, TODO-012

### TODO-014: Add date-based sorting to the event list
**Status:** Completed — implemented and verified against REQ-021, US-021, and AC-041 through AC-043.

Let users sort events by date (ascending/descending) to view upcoming or past events in chronological order. This is especially useful as the event list grows and helps with planning and reviewing event timelines.
**Related:** TODO-008, TODO-013

## Note

TODO-001 through TODO-011 have each been promoted into REQUIREMENTS.md, USER_STORIES.md, and ACCEPTANCE_CRITERIA.md and are now implemented and verified against their Acceptance Criteria (see the Status line on each item above). TODO-006 through TODO-011 cover the frontend dashboard added in this lab (REQ-010 through REQ-015, US-010 through US-015, AC-019 through AC-026).

TODO-012 through TODO-014 were promoted into REQUIREMENTS.md, USER_STORIES.md, and ACCEPTANCE_CRITERIA.md as active scope requirements (REQ-016 through REQ-021, US-016 through US-021, AC-027 through AC-044) and are now implemented and verified against their Acceptance Criteria. They were delivered entirely in the frontend (`public/`); the Event API contract is unchanged.

There are currently no unimplemented proposals in this list.

Any future items added to this list must still be promoted the same way, and implemented only after promotion, per CLAUDE.md.
