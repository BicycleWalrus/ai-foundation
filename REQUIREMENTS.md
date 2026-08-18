# Requirements — v1

Minimal requirements to scaffold the Event API as a basic Express application.

## REQ-001
The application must run as a web server that can accept and respond to HTTP requests.

## REQ-002
The application must expose a way to verify that it is running and reachable.

## REQ-003
The application must allow a new event to be added with the following information: name, date, location, and status.

## REQ-004
The application must allow the current list of events to be retrieved.

## REQ-005
The application must assign a unique identifier to each event when it is added.

## REQ-006
The application must allow a single event to be retrieved by its identifier.

## REQ-007
The application must allow the status of an existing event to be updated by its identifier.

## REQ-008
The application must allow an existing event to be removed by its identifier.

## REQ-009
The application must retain events across application restarts.

## REQ-010
The application must provide a frontend that consumes the existing Event API over HTTP, without requiring any change to the existing API contract.

## REQ-011
The frontend must represent each event using a data model consisting of `id`, `name`, `date`, `location`, and `status`, mapped directly from the event data returned by the API.

## REQ-012
The frontend must display the list of events — including name, date, location, and status — in a simple dashboard view.

## REQ-013
The frontend must show a loading state while event data is being retrieved from the API.

## REQ-014
The frontend must show an empty state when the API returns no events.

## REQ-015
The frontend must show an error state when a request to the API fails.

## REQ-016
The frontend must allow users to create a new event with name, date, location, and status through a form on the dashboard.

## REQ-017
The frontend must allow users to update an existing event's status from the dashboard.

## REQ-018
The frontend must allow users to delete an existing event from the dashboard.

## REQ-019
The frontend must provide a search field to filter events by name.

## REQ-020
The frontend must provide a filter control to display events by status (scheduled, cancelled, completed).

## REQ-021
The frontend must allow users to sort the event list by date in ascending or descending order.
