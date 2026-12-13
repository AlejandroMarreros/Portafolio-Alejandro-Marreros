export function displayText(value, fallback = "") {

  if (value === null || value === undefined) {
    return fallback;
  }

  if (
    typeof value === "string" ||
    typeof value === "number"
  ) {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value
      .map(item => displayText(item))
      .filter(Boolean)
      .join(" · ");
  }

  if (typeof value === "object") {

    const candidate =
      value.name ??
      value.label ??
      value.text ??
      value.title ??
      value.description;

    if (candidate !== undefined) {
      return displayText(candidate, fallback);
    }
  }

  return fallback;
}
