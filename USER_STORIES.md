# User Stories — v1

Lightweight user stories supporting the v1 requirements in REQUIREMENTS.md.

## US-001
As a developer integrating with the Event API, I want the server to accept and respond to HTTP requests, so that I can build on top of a working API.

**Related Requirements:** REQ-001

## US-002
As a developer or operator, I want to check that the API is running and reachable, so that I can confirm it's healthy before relying on it.

**Related Requirements:** REQ-002

## US-003
As an event organizer, I want to add an event with a name, date, location, and status, so that I can capture the essential details of my events.

**Related Requirements:** REQ-003

## US-004
As an event organizer, I want to retrieve the current list of events, so that I can see all the events being tracked.

**Related Requirements:** REQ-004

## US-005
As an event organizer, I want each event I add to be assigned a unique identifier, so that I can reference a specific event later.

**Related Requirements:** REQ-005

## US-006
As an event organizer, I want to retrieve a single event by its identifier, so that I can look up a specific event without scanning the full list.

**Related Requirements:** REQ-006

## US-007
As an event organizer, I want to update the status of an existing event, so that I can keep its state current as it changes.

**Related Requirements:** REQ-007

## US-008
As an event organizer, I want to remove an event by its identifier, so that my event list stays relevant to what I'm actually tracking.

**Related Requirements:** REQ-008

## US-009
As an event organizer, I want my events to still be there after the application restarts, so that I don't lose the events I've been tracking.

**Related Requirements:** REQ-009

## US-010
As an event organizer, I want to use a frontend that talks to the Event API, so that I can manage my events without interacting with the API directly.

**Related Requirements:** REQ-010

## US-011
As an event organizer, I want the frontend to represent each event's id, name, date, location, and status, so that I see the same event details the API tracks.

**Related Requirements:** REQ-011

## US-012
As an event organizer, I want to see all my events together in a simple dashboard, so that I can quickly review what's being tracked.

**Related Requirements:** REQ-012

## US-013
As an event organizer, I want to see a loading indicator while my events are being fetched, so that I know the dashboard is working while it retrieves my data.

**Related Requirements:** REQ-013

## US-014
As an event organizer, I want to see a clear message when there are no events to show, so that I know the dashboard loaded correctly rather than failing silently.

**Related Requirements:** REQ-014

## US-015
As an event organizer, I want to see a clear error message when the dashboard can't reach the API, so that I understand something went wrong instead of assuming I have no events.

**Related Requirements:** REQ-015

## US-016
As an event organizer, I want to create new events directly from the dashboard using a form, so that I don't have to use the API or command line to add events.

**Related Requirements:** REQ-016

## US-017
As an event organizer, I want to update an event's status from the dashboard, so that I can keep event states current without using the API directly.

**Related Requirements:** REQ-017

## US-018
As an event organizer, I want to delete events from the dashboard, so that I can remove unwanted events without using the API or command line.

**Related Requirements:** REQ-018

## US-019
As an event organizer, I want to search for events by name, so that I can quickly find a specific event when my event list grows.

**Related Requirements:** REQ-019

## US-020
As an event organizer, I want to filter events by status, so that I can focus on events in a particular state (e.g., show only scheduled events).

**Related Requirements:** REQ-020

## US-021
As an event organizer, I want to sort events by date, so that I can review my events in chronological order.

**Related Requirements:** REQ-021
