import { processUsers } from "./processUsers.js";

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

try {
    console.log("Processed Users:", processUsers(users));
} catch (err) {
    console.error("Error processing users:", err.message);
}
