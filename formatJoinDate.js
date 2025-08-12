/**
 * Formats the join date or returns a default if missing.
 * @param {string} dateString - Date string to format.
 * @returns {string} Formatted date or "Unknown".
 */
export function formatJoinDate(dateString) {
    return dateString
        ? new Date(dateString).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric"
          })
        : "Unknown";
}
