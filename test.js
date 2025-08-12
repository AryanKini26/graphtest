/**
 * Processes a list of user objects by:
 * 1. Filtering only active users.
 * 2. Normalizing email addresses.
 * 3. Formatting join dates for readability.
 * 
 * @param {Array} users - An array of user objects.
 * @returns {Array} A transformed array of active user data.
 */
function processUsers(users) {
    if (!Array.isArray(users)) {
        throw new Error("Input must be an array of users.");
    }

    return users
        .filter(user => {
            // Only keep active users
            return user.isActive === true;
        })
        .map(user => {
            // Validate name and email
            if (!user.name || !user.email) {
                throw new Error(`User data incomplete: ${JSON.stringify(user)}`);
            }

            return {
                name: user.name.trim(),
                email: user.email.trim().toLowerCase(),
                joined: new Date(user.joined).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                })
            };
        });
}

// Example dataset
const users = [
    { name: "   Aryan   ", email: "Aryan@Example.com", joined: "2024-08-11", isActive: true },
    { name: "Sam", email: "Sam@Example.com", joined: "2023-11-02", isActive: false },
    { name: "Lina", email: "Lina@Example.com", joined: "2025-01-09", isActive: true },
    { name: "InvalidUser", email: "", joined: "2025-02-01", isActive: true }
];

// Running the function with try/catch to handle errors
try {
    const processed = processUsers(users);
    console.log("Processed Users:", processed);
} catch (err) {
    console.error("Error processing users:", err.message);
}
