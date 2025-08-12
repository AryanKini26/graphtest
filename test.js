/**
 * Validates a single user object.
 * @param {Object} user - User object to validate.
 * @throws {Error} If required fields are missing.
 */
function validateUser(user) {
    if (!user.name || !user.email) {
        throw new Error(`User data incomplete: ${JSON.stringify(user)}`);
    }
}

/**
 * Formats the join date or returns a default if missing.
 * @param {string} dateString - Date string to format.
 * @returns {string} Formatted date or "Unknown".
 */
function formatJoinDate(dateString) {
    return dateString
        ? new Date(dateString).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric"
          })
        : "Unknown";
}

/**
 * Processes an array of users recursively.
 * If a user has a `subordinates` array, process them too.
 * @param {Array} users - Array of user objects.
 * @returns {Array} Processed user data.
 */
function processUsers(users) {
    if (!Array.isArray(users)) {
        throw new Error("Input must be an array of users.");
    }

    return users
        .filter(user => user.isActive)
        .map(user => {
            validateUser(user);

            const processedUser = {
                name: user.name.trim(),
                email: user.email.trim().toLowerCase(),
                joined: formatJoinDate(user.joined)
            };

            // Recursively process subordinates if they exist
            if (Array.isArray(user.subordinates) && user.subordinates.length > 0) {
                processedUser.subordinates = processUsers(user.subordinates);
            }

            return processedUser;
        });
}

// Example nested data
const users = [
    {
        name: "Aryan",
        email: "Aryan@Example.com",
        joined: "2024-08-11",
        isActive: true,
        subordinates: [
            {
                name: "Lina",
                email: "Lina@Example.com",
                joined: "2025-01-09",
                isActive: true
            }
        ]
    },
    {
        name: "Sam",
        email: "Sam@Example.com",
        joined: "2023-11-02",
        isActive: false
    }
];

// Test run
try {
    console.log("Processed Users:", processUsers(users));
} catch (err) {
    console.error("Error processing users:", err.message);
}
