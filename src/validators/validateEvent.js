const REQUIRED_FIELDS = ["name", "date", "location", "status"];

function validateEvent(event) {
  const missingFields = REQUIRED_FIELDS.filter((field) => !event || !event[field]);
  return { isValid: missingFields.length === 0, missingFields };
}

module.exports = validateEvent;
