# Acceptance Criteria — v1

Observable, testable conditions for each user story in USER_STORIES.md.

## AC-001
Sending a request to the running application returns a response.

**Related User Story:** US-001

## AC-002
The application starts up and continues running, ready to accept incoming requests.

**Related User Story:** US-001

## AC-003
A request to the application's health-check path returns a response indicating the application is running.

**Related User Story:** US-002

## AC-004
The health-check response is returned with a successful status, distinguishable from an error response.

**Related User Story:** US-002

## AC-005
Adding an event with a name, date, location, and status succeeds.

**Related User Story:** US-003

## AC-006
Adding an event missing any of name, date, location, or status is not accepted as a complete event.

**Related User Story:** US-003

## AC-007
After adding more than one event, retrieving the list of events returns all of them.

**Related User Story:** US-004

## AC-008
Events added by the application remain retrievable after an application restart.

**Related User Story:** US-009

## AC-009
Adding an event returns that event's data including an assigned identifier.

**Related User Story:** US-005

## AC-010
Identifiers assigned to events that exist at the same time are unique from one another. An identifier previously used by a removed event may be reused by a later event.

**Related User Story:** US-005

## AC-011
Requesting an event by an identifier that matches an existing event returns that event's data.

**Related User Story:** US-006

## AC-012
Requesting an event by an identifier that does not match any existing event does not return event data, and the response is distinguishable from a successful lookup.

**Related User Story:** US-006

## AC-013
Updating the status of an existing event, identified by its identifier, is reflected in later retrievals of that event.

**Related User Story:** US-007

## AC-014
Updating the status of an event using an identifier that does not match any existing event is not accepted as a successful update.

**Related User Story:** US-007

## AC-015
An update request that does not include a status is not accepted as a valid update.

**Related User Story:** US-007

## AC-016
Removing an event by its identifier causes it to no longer appear in the list of events.

**Related User Story:** US-008

## AC-017
Removing an event by its identifier causes a subsequent request for that single event to no longer return it.

**Related User Story:** US-008

## AC-018
Removing an event by an identifier that does not match any existing event does not affect any other existing event's data.

**Related User Story:** US-008

## AC-019
The frontend retrieves event data using the Event API's existing endpoints, without requiring any change to the API's existing request or response format.

**Related User Story:** US-010

## AC-020
For each event displayed in the frontend, the id, name, date, location, and status shown match the values returned by the API for that event, with no additional fields introduced.

**Related User Story:** US-011

## AC-021
When the API returns one or more events, the dashboard displays each event's name, date, location, and status.

**Related User Story:** US-012

## AC-022
While a request for event data is in progress, the dashboard displays a loading indicator instead of event data or an error message.

**Related User Story:** US-013

## AC-023
Once a request for event data completes, the loading indicator is no longer displayed.

**Related User Story:** US-013

## AC-024
When the API returns an empty list of events, the dashboard displays a message indicating there are no events, rather than a blank area.

**Related User Story:** US-014

## AC-025
When a request to the API fails, the dashboard displays an error message rather than event data or a blank dashboard.

**Related User Story:** US-015

## AC-026
The error message shown when a request fails is distinguishable from the empty-events message, so a failed request cannot be mistaken for a list with zero events.

**Related User Story:** US-015

## AC-027
The dashboard displays a form that accepts input for event name, date, location, and status.

**Related User Story:** US-016

## AC-028
Submitting the create form with all required fields populated successfully creates a new event via the API and reflects it in the dashboard without requiring a page reload.

**Related User Story:** US-016

## AC-029
Submitting the create form missing any required field is not accepted as a valid submission and displays a validation message.

**Related User Story:** US-016

## AC-030
After creating an event through the form, the form is cleared and ready for another entry.

**Related User Story:** US-016

## AC-031
Each event in the dashboard displays a control (button or dropdown) to change its status.

**Related User Story:** US-017

## AC-032
Selecting a new status for an event from the dashboard updates that event via the API and reflects the change in the dashboard without requiring a page reload.

**Related User Story:** US-017

## AC-033
Each event in the dashboard displays a delete control (button).

**Related User Story:** US-018

## AC-034
Clicking the delete control for an event removes it from the dashboard via the API and no longer displays it in the event list.

**Related User Story:** US-018

## AC-035
A search field is present on the dashboard and accepts text input for event names.

**Related User Story:** US-019

## AC-036
Entering text in the search field filters the displayed events to show only those whose name contains the search text (case-insensitive matching).

**Related User Story:** US-019

## AC-037
Clearing the search field restores the full event list to the dashboard.

**Related User Story:** US-019

## AC-038
A filter control is present on the dashboard to filter events by status.

**Related User Story:** US-020

## AC-039
Selecting one or more status values from the filter displays only events matching those statuses on the dashboard.

**Related User Story:** US-020

## AC-040
Clearing the status filter restores the full event list to the dashboard.

**Related User Story:** US-020

## AC-041
A sort control is present on the dashboard to sort events by date.

**Related User Story:** US-021

## AC-042
Selecting ascending date sort displays events in order from earliest to latest date.

**Related User Story:** US-021

## AC-043
Selecting descending date sort displays events in order from latest to earliest date.

**Related User Story:** US-021

## AC-044
Search, filter, and sort controls all work together and can be applied simultaneously to refine the displayed event list.

**Related User Story:** US-019, US-020, US-021
