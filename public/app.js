const STATUSES = ["scheduled", "cancelled", "completed"];

const dashboard = document.getElementById("dashboard");
const createForm = document.getElementById("create-form");
const searchInput = document.getElementById("search");
const statusFilters = document.getElementById("status-filters");
const sortSelect = document.getElementById("sort");

let events = [];

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function toEvent(raw) {
  return {
    id: raw.id,
    name: raw.name,
    date: raw.date,
    location: raw.location,
    status: raw.status,
  };
}

function renderLoading() {
  dashboard.innerHTML = '<p class="status">Loading events&hellip;</p>';
}

function renderError() {
  dashboard.innerHTML =
    '<p class="status status-error">Unable to load events. Please try again later.</p>';
}

function renderEmpty() {
  dashboard.innerHTML = '<p class="status">No events to show.</p>';
}

function renderNoMatches() {
  dashboard.innerHTML = '<p class="status">No events match the current search and filters.</p>';
}

function statusOptions(current) {
  const options = STATUSES.includes(current) ? STATUSES : [...STATUSES, current];

  return options
    .map((status) => {
      const selected = status === current ? " selected" : "";
      return `<option value="${escapeHtml(status)}"${selected}>${escapeHtml(status)}</option>`;
    })
    .join("");
}

function renderEvents(list) {
  const rows = list
    .map(
      (event) => `
        <tr>
          <td>${escapeHtml(event.name)}</td>
          <td>${escapeHtml(event.date)}</td>
          <td>${escapeHtml(event.location)}</td>
          <td>
            <select class="status-select" data-id="${escapeHtml(event.id)}" aria-label="Status">
              ${statusOptions(event.status)}
            </select>
          </td>
          <td>
            <button type="button" class="delete-button" data-id="${escapeHtml(event.id)}">
              Delete
            </button>
          </td>
        </tr>
      `
    )
    .join("");

  dashboard.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Date</th>
          <th>Location</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function visibleEvents() {
  const term = searchInput.value.trim().toLowerCase();
  const selectedStatuses = Array.from(
    statusFilters.querySelectorAll("input[type=checkbox]:checked")
  ).map((checkbox) => checkbox.value);

  let list = events;

  if (term) {
    list = list.filter((event) => String(event.name).toLowerCase().includes(term));
  }

  if (selectedStatuses.length > 0) {
    list = list.filter((event) => selectedStatuses.includes(event.status));
  }

  const order = sortSelect.value;

  if (order === "asc" || order === "desc") {
    list = [...list].sort((a, b) => String(a.date).localeCompare(String(b.date)));

    if (order === "desc") {
      list.reverse();
    }
  }

  return list;
}

function render() {
  if (events.length === 0) {
    renderEmpty();
    return;
  }

  const list = visibleEvents();

  if (list.length === 0) {
    renderNoMatches();
    return;
  }

  renderEvents(list);
}

async function loadEvents() {
  renderLoading();

  let response;
  try {
    response = await fetch("/events");
  } catch (err) {
    renderError();
    return;
  }

  if (!response.ok) {
    renderError();
    return;
  }

  let data;
  try {
    data = await response.json();
  } catch (err) {
    renderError();
    return;
  }

  events = data.map(toEvent);
  render();
}

async function submitCreate(event) {
  event.preventDefault();

  const form = event.target;
  const payload = {
    name: form.elements.name.value,
    date: form.elements.date.value,
    location: form.elements.location.value,
    status: form.elements.status.value,
  };

  let response;
  try {
    response = await fetch("/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    renderError();
    return;
  }

  if (!response.ok) {
    renderError();
    return;
  }

  form.reset();
  await loadEvents();
}

async function changeStatus(id, status) {
  let response;
  try {
    response = await fetch(`/events/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  } catch (err) {
    renderError();
    return;
  }

  if (!response.ok) {
    renderError();
    return;
  }

  await loadEvents();
}

async function deleteEvent(id) {
  let response;
  try {
    response = await fetch(`/events/${id}`, { method: "DELETE" });
  } catch (err) {
    renderError();
    return;
  }

  if (!response.ok) {
    renderError();
    return;
  }

  await loadEvents();
}

createForm.addEventListener("submit", submitCreate);
searchInput.addEventListener("input", render);
statusFilters.addEventListener("change", render);
sortSelect.addEventListener("change", render);

dashboard.addEventListener("change", (event) => {
  if (event.target.matches(".status-select")) {
    changeStatus(event.target.dataset.id, event.target.value);
  }
});

dashboard.addEventListener("click", (event) => {
  if (event.target.matches(".delete-button")) {
    deleteEvent(event.target.dataset.id);
  }
});

loadEvents();
