// Utility: Filter and transform a list of users
function processUsers(users) {
    return users
        .filter(user => user.isActive)
        .map(user => ({
            name: user.name,
            email: user.email.toLowerCase(),
            joined: new Date(user.joined).toLocaleDateString()
        }));
}

// Example data
const users = [
    { name: "Aryan", email: "Aryan@Example.com", joined: "2024-08-11", isActive: true },
    { name: "Sam", email: "Sam@Example.com", joined: "2023-11-02", isActive: false },
    { name: "Lina", email: "Lina@Example.com", joined: "2025-01-09", isActive: true }
];

// Run and display result
console.log("Processed Users:", processUsers(users));
